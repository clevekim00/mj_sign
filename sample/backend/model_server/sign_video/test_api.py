"""Exercise real video conversion and the HTTP contract without any paid calls."""
from io import BytesIO
import json
import os
import unittest
from unittest.mock import patch

import av
import httpx
from fastapi.testclient import TestClient

from fastapi import FastAPI
from . import api, astra
from .video import silent_mp4


def fixture(fmt="mp4", n=15):
    buffer = BytesIO()
    with av.open(buffer, "w", format=fmt) as dest:
        dest.metadata["title"] = "not-for-upload"
        stream = dest.add_stream("libx264" if fmt == "mp4" else "libvpx", rate=15)
        stream.width, stream.height = 160, 120
        if fmt == "mp4":
            stream.set_display_rotation(90)
            audio = dest.add_stream("aac", rate=48000)
            silence = av.AudioFrame(format="fltp", layout="stereo", samples=1024)
            silence.sample_rate = 48000
            for plane in silence.planes:
                plane.update(bytes(plane.buffer_size))
            for pkt in audio.encode(silence) + audio.encode():
                dest.mux(pkt)
        for i in range(n):
            frame = av.VideoFrame(160, 120, "yuv420p")
            for j, plane in enumerate(frame.planes):
                plane.update(bytes([128 if j else 20 + i % 170]) * plane.buffer_size)
            for pkt in stream.encode(frame):
                dest.mux(pkt)
        for pkt in stream.encode():
            dest.mux(pkt)
    return buffer.getvalue()


def answer(candidate):
    return {"status": "completed", "output": [
        {"type": "video_read_call", "call_id": "v1"},
        {"type": "video_read_call_output", "call_id": "v1",
         "output": {"frames": [{"timestamp_seconds": 0.5}]}},
        {"type": "message", "content": [
            {"type": "output_text", "text": json.dumps({"candidate": candidate})}]}]}


class VideoApi(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.mp4 = fixture()

    def setUp(self):
        self.use_provider("preview")
        self.env = patch.dict(os.environ, {"OPENAI_API_KEY": ""})
        self.env.start()
        self.addCleanup(self.env.stop)

    def use_provider(self, provider):
        app = FastAPI()
        app.include_router(api.video_router(provider))
        self.client = TestClient(app)
        self.addCleanup(self.client.close)

    def send(self, task="ksl", consent="preview", clip=None, mime="video/mp4"):
        return self.client.post("/api/v2/recognize/video/" + task, content=self.mp4 if clip is None else clip,
                                headers={"Content-Type": mime, "X-Video-Consent": consent})

    def test_preview(self):
        with patch.object(astra, "openai_client", side_effect=AssertionError):
            for task in api.LANGUAGES:
                response = self.send(task)
                self.assertEqual(response.status_code, 200, response.text)
                self.assertIsNone(response.json()["candidate"])
                self.assertEqual(response.json()["frames"], 15)
                self.assertEqual(response.json()["status"], "validated")
            self.assertEqual(self.send(clip=fixture("webm"), mime="video/webm").status_code, 200)

    def test_minimize(self):
        with av.open(BytesIO(self.mp4)) as src:
            self.assertEqual(len(src.streams.audio), 1)
        clip, count = silent_mp4(self.mp4)
        with av.open(BytesIO(clip)) as video:
            self.assertNotIn("title", video.metadata)
            self.assertEqual(len(video.streams), 1)
            self.assertEqual(video.streams[0].type, "video")
            frames = list(video.decode(video=0))
            self.assertEqual(len(frames), count)
            self.assertEqual(frames[0].rotation, 90)

    def test_limits(self):
        self.assertEqual(self.send(clip=b"bad").status_code, 422)
        self.assertEqual(self.send(clip=b"0123ftypbad").status_code, 422)
        self.assertEqual(self.send(clip=fixture(n=125)).status_code, 422)
        self.assertEqual(self.send(mime="text/html").status_code, 415)
        self.assertEqual(self.send(task="other").status_code, 422)
        with patch.object(api, "MAX_BYTES", 64):
            self.assertEqual(self.send().status_code, 413)

    def test_consent_and_key(self):
        self.assertEqual(self.send(consent="").status_code, 403)
        self.use_provider("astra")
        self.assertEqual(self.send(consent="astra").status_code, 503)
        os.environ["OPENAI_API_KEY"] = "offline"
        self.assertEqual(self.send().status_code, 403)

    def mock_call(self, result, deleted=True, status=200, language="ksl"):
        self.use_provider("astra")
        os.environ["OPENAI_API_KEY"] = "offline"
        paths = []

        def handler(request):
            paths.append((request.method, request.url.path))
            if request.url.path == "/v1/files":
                self.assertIn(b"clip.mp4", request.content)
                self.assertIn(b"user_data", request.content)
                self.assertIn(b"3600", request.content)
                self.assertNotIn(b"not-for-upload", request.content)
                return httpx.Response(200, json={"id": "file-abc"})
            if request.url.path == "/v1/responses":
                body = json.loads(request.content)
                self.assertEqual(body["model"], "gpt-6.3-astra")
                self.assertFalse(body["store"])
                self.assertEqual(body["tools"], [{"type": "video_read", "execution": "server"}])
                video, prompt = body["input"][0]["content"]
                self.assertEqual(video, {"type": "input_video_reference", "execution": "server",
                                         "file_id": "file-abc"})
                self.assertIn("Korean Sign Language" if language == "ksl" else "American Sign Language", prompt["text"])
                return httpx.Response(status, json=result)
            return httpx.Response(200 if deleted else 500, json={"deleted": deleted})

        client = httpx.AsyncClient(base_url="https://api.openai.com/v1/",
                                   transport=httpx.MockTransport(handler))
        with patch.object(astra, "openai_client", return_value=client):
            response = self.send(task=language, consent="astra")
        self.assertEqual(paths, [("POST", "/v1/files"), ("POST", "/v1/responses"),
                                 ("DELETE", "/v1/files/file-abc")])
        return response

    def test_checkpoint(self):
        class LocalModel:
            model_version = "test-ksl"
            sign_languages = ("ksl",)

            def recognize(self, *, video_mp4, sign_language):
                with av.open(BytesIO(video_mp4)) as src:
                    assert not src.streams.audio and sign_language == "ksl"
                return "테스트"

        with patch.dict(os.environ, SIGN_VIDEO_ENGINE_FACTORY="fixture:load", SIGN_VIDEO_CHECKPOINT_PATH=__file__), \
                patch.object(api.importlib, "import_module") as loader:
            loader.return_value.load.return_value = LocalModel()
            self.use_provider("checkpoint")
        with patch.object(astra, "openai_client", side_effect=AssertionError):
            self.assertEqual(self.client.get("/api/v2/video/ready").status_code, 200)
            self.assertEqual(self.send(task="asl", consent="checkpoint").status_code, 400)
            self.assertEqual(self.send(consent="astra").status_code, 403)
            for _ in range(2):
                response = self.send(consent="checkpoint").json()
                self.assertEqual(response["model"], "test-ksl")
                self.assertEqual(response["candidate"], "테스트")
            loader.return_value.load.assert_called_once()

    def test_no_inference_in_preview(self):
        self.assertEqual(self.client.get("/api/v2/video/ready").status_code, 503)
        self.assertEqual(self.client.get("/api/v2/video/health").json()["sign_languages"], ["ksl", "asl"])
        self.assertEqual(self.send(task="lip-ko").status_code, 422)
        with self.assertRaises(ValueError), patch.dict(os.environ, SIGN_VIDEO_ENGINE_FACTORY=""):
            api.video_router("checkpoint")

    def test_asl(self):
        response = self.mock_call(answer("hello"), language="asl").json()
        self.assertEqual(response["sign_language"], "asl")
        self.assertEqual(response["locale"], "en-US")
        self.assertEqual(response["candidate"], "hello")

    def test_candidate(self):
        result = self.mock_call(answer("안녕하세요")).json()
        self.assertEqual(result["status"], "review")
        self.assertEqual(result["candidate"], "안녕하세요")
        self.assertTrue(result["requires_confirmation"])
        self.assertTrue(result["file_deleted"])

    def test_abstain(self):
        result = self.mock_call(answer(None)).json()
        self.assertEqual(result["status"], "uncertain")
        self.assertIsNone(result["candidate"])

    def test_missing_evidence_or_invalid_response(self):
        no_frames = answer("잘못된 답")
        del no_frames["output"][1]
        self.assertEqual(self.mock_call(no_frames).status_code, 502)
        self.assertEqual(self.mock_call(answer(12)).status_code, 502)
        self.assertEqual(self.mock_call({"status": "incomplete"}).status_code, 502)

    def test_api_error_still_deletes(self):
        response = self.mock_call({"error": "private content"}, status=429)
        self.assertEqual(response.status_code, 429)
        self.assertNotIn("private content", response.text)

    def test_cleanup_warning(self):
        with self.assertLogs(astra.log, level="WARNING"):
            self.assertFalse(self.mock_call(answer(None), deleted=False).json()["file_deleted"])


if __name__ == "__main__":
    unittest.main()
