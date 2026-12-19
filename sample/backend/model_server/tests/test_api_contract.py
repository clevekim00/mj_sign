import asyncio
import base64
import sys
import unittest
from pathlib import Path
from unittest.mock import patch

from fastapi import HTTPException

MODEL_SERVER_ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(MODEL_SERVER_ROOT))

import main  # noqa: E402
from recognition_engine import PluggableCheckpointRecognitionEngine  # noqa: E402
from schema import landmark_pb2  # noqa: E402


class TestCheckpoint:
    model_version = "test-ksl-v1"

    def __init__(self, path):
        self.score = 0.9

    def recognize(self, chunk, profile):
        return profile.sign_language + str(len(chunk.frames)), self.score


class ApiContractTest(unittest.TestCase):
    def test_checkpoint_metadata_and_invalid_scores(self):
        engine = PluggableCheckpointRecognitionEngine(__file__, __name__ + ":TestCheckpoint")
        self.assertTrue(engine.ready)
        chunk = landmark_pb2.ClientStreamChunk(session_id="ksl", segment_id="part-1")
        chunk.frames.add(timestamp_ms=100)
        request = main.InferenceRequest(
            session_id="ksl",
            protobuf_b64=base64.b64encode(chunk.SerializeToString()).decode("ascii"),
        )
        with patch.object(main, "recognition_engine", engine), patch.object(main, "USE_REAL_MODEL", True):
            result = asyncio.run(main.recognize_sign(request))
            self.assertEqual("ksl1", result["text"])
            self.assertEqual("real", result["engine_mode"])
            self.assertEqual("test-ksl-v1", result["model_version"])
            self.assertEqual("part-1", result["segment_id"])
            engine._delegate.score = float("nan")
            with self.assertRaises(RuntimeError):
                engine.recognize(chunk, main.profile_registry.get("sign-gemma-ko"))

    def test_real_model_flag_precedence_and_legacy_fallback(self):
        self.assertTrue(main.real_model_enabled({"SIGN_USE_REAL_MODEL": "true"}))
        self.assertTrue(main.real_model_enabled({"USE_REAL_MODEL": "true"}))
        self.assertFalse(main.real_model_enabled({
            "SIGN_USE_REAL_MODEL": "false", "USE_REAL_MODEL": "true",
        }))
        self.assertFalse(main.real_model_enabled({}))

    def test_rejects_invalid_base64(self):
        request = main.InferenceRequest(
            session_id="session-1",
            protobuf_b64="not-valid-base64!",
            frame_count=1,
        )

        with self.assertRaises(HTTPException) as context:
            asyncio.run(main.recognize_sign(request))

        self.assertEqual(400, context.exception.status_code)

    def test_rejects_envelope_and_protobuf_session_mismatch(self):
        chunk = landmark_pb2.ClientStreamChunk(session_id="protobuf-session")
        chunk.frames.add(timestamp_ms=1)
        request = main.InferenceRequest(
            session_id="envelope-session",
            protobuf_b64=base64.b64encode(chunk.SerializeToString()).decode("ascii"),
            frame_count=1,
        )

        with self.assertRaises(HTTPException) as context:
            asyncio.run(main.recognize_sign(request))

        self.assertEqual(400, context.exception.status_code)
        self.assertIn("session_id mismatch", context.exception.detail)

    def test_mock_engine_returns_protocol_metadata(self):
        chunk = landmark_pb2.ClientStreamChunk(session_id="session-ok")
        chunk.frames.add(timestamp_ms=1)
        request = main.InferenceRequest(
            session_id="session-ok",
            protobuf_b64=base64.b64encode(chunk.SerializeToString()).decode("ascii"),
            frame_count=1,
        )

        response = asyncio.run(main.recognize_sign(request))

        self.assertEqual("session-ok", response["session_id"])
        self.assertEqual("signbridge-model-v1", response["protocol_version"])
        self.assertEqual(0.0, response["confidence"])
        self.assertEqual("mock", response["engine_mode"])
        self.assertEqual("mock-v1", response["model_version"])
        self.assertEqual("ksl", response["sign_language"])

    def test_seven_mock_routes_do_not_enable_real_languages(self):
        chunk = landmark_pb2.ClientStreamChunk(session_id="demo")
        chunk.frames.add(timestamp_ms=1)
        for sign, language in zip("ksl asl jsl csl lsf dgs lse".split(), "ko en ja zh fr de es".split()):
            request = main.InferenceRequest(session_id="demo", sign_language=sign,
                protobuf_b64=base64.b64encode(chunk.SerializeToString()).decode("ascii"))
            result = asyncio.run(main.recognize_sign(request))
            self.assertEqual(result["locale"][:2], language)
            self.assertEqual(result["engine_mode"], "mock")
            self.assertEqual(result["confidence"], 0)
        with patch.object(main, "USE_REAL_MODEL", True), patch.dict(main.os.environ, {"SIGN_RECOGNITION_PROFILES": "sign-gemma-ko"}):
            self.assertEqual(main.health_check()["loaded_profiles"], ["sign-gemma-ko"])
            with self.assertRaises(HTTPException) as error:
                asyncio.run(main.recognize_sign(request))
            self.assertEqual(error.exception.status_code, 400)

    def test_checkpoint_default_only_advertises_enabled_routes(self):
        with patch.object(main, "USE_REAL_MODEL", True), patch.dict(main.os.environ, {"SIGN_RECOGNITION_PROFILES": "sign-gemma"}):
            self.assertEqual(main.health_check()["default_profile"], "sign-gemma")
            main.os.environ["SIGN_RECOGNITION_PROFILES"] = "invalid"
            self.assertIsNone(main.health_check()["default_profile"])
            self.assertEqual(main.readiness_check().status_code, 503)

    def test_profile_selection_and_segment(self):
        chunk = landmark_pb2.ClientStreamChunk(session_id="one", segment_id="first")
        chunk.frames.add(timestamp_ms=1)
        request = main.InferenceRequest(
            session_id="one",
            protobuf_b64=base64.b64encode(chunk.SerializeToString()).decode("ascii"),
            sign_language="asl",
        )
        result = asyncio.run(main.recognize_sign(request))
        self.assertEqual("sign-gemma", result["model_profile"])
        self.assertEqual("first", result["segment_id"])
        request.model_profile = "sign-gemma-ko"
        with self.assertRaises(HTTPException) as error:
            asyncio.run(main.recognize_sign(request))
        self.assertEqual(400, error.exception.status_code)
        request.model_profile = "missing"
        with self.assertRaises(HTTPException) as error:
            asyncio.run(main.recognize_sign(request))
        self.assertEqual(400, error.exception.status_code)


if __name__ == "__main__":
    unittest.main()
