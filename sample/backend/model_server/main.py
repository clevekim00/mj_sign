import os
import base64
import time
import binascii
from fastapi import FastAPI, HTTPException
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from starlette.concurrency import run_in_threadpool
from logger_config import logger
from schema import landmark_pb2
from profile_registry import DEFAULT_PROTOCOL_VERSION, normalize_protocol_version, profile_registry
from recognition_engine import build_recognition_engine

app = FastAPI(title="SignBridge Inference Server")


def real_model_enabled(environment):
    """Read the canonical real-model flag, with a legacy compatibility fallback."""
    return environment.get(
        "SIGN_USE_REAL_MODEL", environment.get("USE_REAL_MODEL", "false")
    ).strip().lower() == "true"


USE_REAL_MODEL = real_model_enabled(os.environ)
recognition_engine = build_recognition_engine(USE_REAL_MODEL)


class InferenceRequest(BaseModel):
    session_id: str
    protobuf_b64: str
    frame_count: int | None = None
    transport: str | None = None
    client_schema_version: str | None = None
    protocol_version: str = DEFAULT_PROTOCOL_VERSION
    locale: str | None = None
    sign_language: str | None = None
    model_profile: str | None = None


def enabled_profiles():
    if not USE_REAL_MODEL:
        return profile_registry.all()
    # An installed checkpoint must not imply that all demo languages are supported.
    names = os.getenv("SIGN_RECOGNITION_PROFILES", profile_registry.default_profile).split(",")
    allowed = {name.strip() for name in names}
    return [p for p in profile_registry.all() if p.model_profile in allowed]


@app.on_event("startup")
async def startup_event():
    logger.info(
        "Starting with recognition engine metadata=%s. Available profiles: %s",
        recognition_engine.metadata,
        [profile.model_profile for profile in enabled_profiles()],
    )


@app.get("/health")
def health_check():
    available = enabled_profiles()
    default = next((p for p in available if p.model_profile == profile_registry.default_profile),
                   available[0] if available else None)
    profiles = []
    for profile in available:
        info = profile.metadata(loaded=recognition_engine.ready)
        if not USE_REAL_MODEL:
            info.update(model_id="mock", model_family="mock", model_version="mock-v1")
        else:
            info.update(model_family="checkpoint", model_id=profile.model_profile,
                        model_version=recognition_engine.metadata.get("model_version") or "checkpoint")
        profiles.append(info)
    return {
        "status": "ok",
        "mode": "real" if USE_REAL_MODEL else "mock",
        "default_profile": default.model_profile if default else None,
        "loaded_profiles": (
            [profile.model_profile for profile in available]
            if recognition_engine.ready
            else []
        ),
        "profiles": profiles,
        "recognition_engine": recognition_engine.metadata,
    }



@app.get("/ready")
def readiness_check():
    ready = recognition_engine.ready and bool(enabled_profiles())
    body = health_check()
    body["status"] = "ready" if ready else "not_ready"
    return JSONResponse(status_code=200 if ready else 503, content=body)


@app.post("/api/v2/recognize")
async def recognize_sign(req: InferenceRequest):
    started_at = time.monotonic()
    try:
        if not recognition_engine.ready:
            raise HTTPException(status_code=503, detail="Recognition engine is not ready")
        profile = profile_registry.resolve(req.model_profile, req.locale, req.sign_language)
        available = enabled_profiles()
        if not (req.model_profile or req.sign_language or req.locale) and available and profile not in available:
            profile = available[0]
        if profile not in available:
            raise HTTPException(status_code=400, detail="Profile unavailable for this checkpoint")
        if req.model_profile and req.model_profile != profile.model_profile:
            raise HTTPException(status_code=400, detail="Unsupported model_profile")
        if req.sign_language and req.sign_language.lower() != profile.sign_language:
            raise HTTPException(status_code=400, detail="sign_language does not match model_profile")
        protocol_version = normalize_protocol_version(req.protocol_version)
        # Decode the base64 protobuf string
        try:
            decoded_bytes = base64.b64decode(req.protobuf_b64, validate=True)
        except (binascii.Error, ValueError) as error:
            raise HTTPException(status_code=400, detail="Invalid base64 protobuf payload") from error
        chunk = landmark_pb2.ClientStreamChunk()
        try:
            chunk.ParseFromString(decoded_bytes)
        except Exception as error:
            raise HTTPException(status_code=400, detail="Invalid protobuf payload") from error
        
        frame_count = len(chunk.frames)
        if chunk.session_id != req.session_id:
            raise HTTPException(status_code=400, detail="Envelope and protobuf session_id mismatch")
        if req.frame_count is not None and req.frame_count != frame_count:
            raise HTTPException(status_code=400, detail="frame_count does not match protobuf payload")
        logger.info(
            "Processing session %s with %s frames locale=%s sign_language=%s model_profile=%s",
            req.session_id,
            frame_count,
            req.locale or profile.locale,
            req.sign_language or profile.sign_language,
            profile.model_profile,
        )

        if frame_count == 0:
            raise HTTPException(status_code=400, detail="No frames provided")

        if USE_REAL_MODEL:
            result_text, confidence = await run_in_threadpool(recognition_engine.recognize, chunk, profile)
        else:
            result_text, confidence = recognition_engine.recognize(chunk, profile)
        return {
            "session_id": req.session_id,
            "text": result_text,
            "engine_mode": "real" if USE_REAL_MODEL else "mock",
            "segment_id": chunk.segment_id,
            "is_final": True,
            "confidence": max(0.0, min(1.0, confidence)),
            "processing_time_ms": int((time.monotonic() - started_at) * 1000),
            "model_version": recognition_engine.metadata.get("model_version") or "checkpoint",
            "protocol_version": protocol_version,
            "locale": req.locale or profile.locale,
            "sign_language": req.sign_language or profile.sign_language,
            "model_profile": profile.model_profile,
        }

    except HTTPException:
        raise
    except Exception as error:
        logger.exception("Inference error")
        raise HTTPException(status_code=500, detail="Internal inference error") from error

# Raw video and landmark protobuf are separate contracts. Do not import the
# optional codecs, load video weights or expose uploads unless explicitly enabled.
if os.getenv("SIGN_VIDEO_PROVIDER"):
    from sign_video.api import video_router

    app.include_router(video_router(os.environ["SIGN_VIDEO_PROVIDER"]))


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=int(os.getenv("PORT", 8000)))
