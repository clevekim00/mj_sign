"""Sign-language video endpoint. One provider per process, no implicit cloud fallback."""
import asyncio
import importlib
import os
from pathlib import Path
from threading import Lock
from typing import Literal

import av
import httpx
from fastapi import APIRouter, Depends, Header, HTTPException, Request
from fastapi.responses import FileResponse, JSONResponse
from starlette.concurrency import run_in_threadpool

from . import astra
from .video import MAX_BYTES, silent_mp4

LANGUAGES = {"ksl": "ko-KR", "asl": "en-US"}


class VideoCheckpoint:
    """Load a trusted operator-supplied model once. Serialize calls on its worker."""
    def __init__(self):
        module, _, name = os.environ.get("SIGN_VIDEO_ENGINE_FACTORY", "").partition(":")
        path = Path(os.environ.get("SIGN_VIDEO_CHECKPOINT_PATH", "")).expanduser()
        if not module or not name or not os.getenv("SIGN_VIDEO_CHECKPOINT_PATH") or not path.exists():
            raise ValueError("Set SIGN_VIDEO_ENGINE_FACTORY=module:function and SIGN_VIDEO_CHECKPOINT_PATH")
        self.model = getattr(importlib.import_module(module), name)(str(path))
        self.lock = Lock()
        self.version = self.model.model_version
        self.languages = tuple(self.model.sign_languages)
        if (not callable(self.model.recognize) or not isinstance(self.version, str)
                or not self.version.strip() or not self.languages or not set(self.languages) <= LANGUAGES.keys()):
            raise ValueError("Invalid sign video model metadata")

    def recognize(self, clip: bytes, language: str):
        with self.lock:
            return self.model.recognize(video_mp4=clip, sign_language=language)


def validate_candidate(value):
    if value is None:
        return None
    if not isinstance(value, str) or not 1 <= len(value.strip()) <= 160:
        raise ValueError("Invalid candidate")
    return value.strip()


async def require_local_host(request: Request):
    if request.url.hostname not in {"localhost", "127.0.0.1", "testserver"}:
        raise HTTPException(400, "Local video sample only")


def video_router(provider: str) -> APIRouter:
    if provider not in {"preview", "astra", "checkpoint"}:
        raise ValueError("SIGN_VIDEO_PROVIDER must be preview, checkpoint or astra")
    checkpoint = VideoCheckpoint() if provider == "checkpoint" else None
    languages = checkpoint.languages if checkpoint else tuple(LANGUAGES)
    model = checkpoint.version if checkpoint else astra.MODEL if provider == "astra" else None
    capacity = asyncio.Semaphore(2)
    router = APIRouter(tags=["Sign video"], dependencies=[Depends(require_local_host)])

    def configured():
        return checkpoint is not None or (provider == "astra" and bool(os.getenv("OPENAI_API_KEY", "").strip()))

    @router.get("/", include_in_schema=False)
    def page():
        return FileResponse(Path(__file__).with_name("index.html"), headers={
            "Cache-Control": "no-store", "Permissions-Policy": "microphone=()", "X-Frame-Options": "DENY"})

    @router.get("/api/v2/video/health")
    def health():
        return {"provider": provider, "model": model, "sign_languages": languages,
                "inference_configured": configured(), "max_bytes": MAX_BYTES}

    @router.get("/api/v2/video/ready")
    def ready():
        return JSONResponse(health(), status_code=200 if configured() else 503)

    @router.post("/api/v2/recognize/video/{sign_language}",
                 openapi_extra={"requestBody": {"required": True, "content": {
                     mime: {"schema": {"type": "string", "format": "binary"}}
                     for mime in ("video/mp4", "video/webm")}}})
    async def analyze(sign_language: Literal["ksl", "asl"], request: Request,
                      x_video_consent: str = Header(default="")):
        """Recognize one isolated sign. A candidate always requires user review."""
        if sign_language not in languages:
            raise HTTPException(400, "이 모델이 지원하지 않는 수어입니다.")
        if provider != "preview" and not configured():
            raise HTTPException(503, "서버의 OPENAI_API_KEY 설정을 확인하세요.")
        if x_video_consent != provider:
            raise HTTPException(403, "현재 처리 방식에 대한 전송 동의가 필요합니다.")
        if request.headers.get("content-type", "").split(";")[0] not in ("video/mp4", "video/webm"):
            raise HTTPException(415, "MP4 또는 WebM만 지원합니다.")
        if capacity.locked():
            raise HTTPException(429, "다른 영상 처리 중입니다. 잠시 후 다시 시도하세요.")
        async with capacity:
            raw = bytearray()
            async for block in request.stream():
                if len(raw) + len(block) > MAX_BYTES:
                    raise HTTPException(413, "12 MiB 이하 영상만 사용할 수 있습니다.")
                raw.extend(block)
            try:
                clip, count = await run_in_threadpool(silent_mp4, bytes(raw))
            except (av.FFmpegError, ValueError, OverflowError):
                raise HTTPException(422, "영상을 읽지 못했습니다. 8초 이내의 MP4 또는 WebM을 사용하세요.") from None

            result = {"sign_language": sign_language, "locale": LANGUAGES[sign_language],
                      "provider": provider, "model": model, "frames": count,
                      "requires_confirmation": True, "candidate": None}
            if provider == "preview":
                return {**result, "status": "validated"}
            if checkpoint:
                try:
                    value = await run_in_threadpool(checkpoint.recognize, clip, sign_language)
                    text = validate_candidate(value)
                except Exception:
                    raise HTTPException(500, "수어 모델 추론에 실패했습니다.") from None
            else:
                try:
                    async with astra.openai_client() as client:
                        value, deleted = await astra.recognize(client, clip, sign_language)
                    result["file_deleted"] = deleted
                    text = validate_candidate(value)
                except httpx.TimeoutException:
                    raise HTTPException(504, "영상 분석 응답 시간이 초과되었습니다.") from None
                except httpx.HTTPStatusError as exc:
                    if exc.response.status_code == 429:
                        raise HTTPException(429, "OpenAI 사용량 또는 호출 한도를 확인하세요.") from None
                    raise HTTPException(502, "OpenAI 요청 실패. 서버의 키와 모델 접근 권한을 확인하세요.") from None
                except (httpx.HTTPError, KeyError, ValueError, TypeError, AttributeError):
                    raise HTTPException(502, "영상 분석 응답을 검증하지 못했습니다.") from None
            return {**result, "candidate": text, "status": "review" if text else "uncertain"}

    return router
