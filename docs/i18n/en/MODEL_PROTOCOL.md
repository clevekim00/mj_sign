# Model server protocol

[한국어](../ko/MODEL_PROTOCOL.md) · **English** · [日本語](../ja/MODEL_PROTOCOL.md) · [简体中文](../zh/MODEL_PROTOCOL.md) · [Français](../fr/MODEL_PROTOCOL.md) · [Deutsch](../de/MODEL_PROTOCOL.md) · [Español](../es/MODEL_PROTOCOL.md)

[User and developer guide](README.md) · [SignBridge](../../../README_en.md)

## GET /api/v2/model-profiles

```json
{
  "default_profile": {
    "locale": "ko-KR",
    "sign_language": "ksl",
    "model_profile": "sign-gemma-ko",
    "protocol_version": "signbridge-model-v1",
    "is_default": true
  },
  "profiles": [
    {
      "locale": "en-US",
      "sign_language": "asl",
      "model_profile": "sign-gemma",
      "protocol_version": "signbridge-model-v1",
      "is_default": false
    }
  ]
}
```

The bridge lists configured routes. Check mode and loaded_profiles separately on the model server at `/ready`. Unknown or mismatched routes cause HTTP 400 for REST synthesis or unsupported-profile followed by WebSocket closure.

## POST /api/v2/recognize

Replace the example protobuf_b64 with a serialized, Base64-encoded ClientStreamChunk. Match the session ID and frame count to the payload. Keep field names identical across HTTP and queue transports.

```json
{
  "session_id": "sample-en",
  "protobuf_b64": "BASE64_PROTOBUF_CLIENT_STREAM_CHUNK",
  "frame_count": 12,
  "transport": "protobuf-b64",
  "client_schema_version": "v1",
  "protocol_version": "signbridge-model-v1",
  "locale": "en-US",
  "sign_language": "asl",
  "model_profile": "sign-gemma"
}
```

```json
{
  "session_id": "sample-en",
  "text": "Nice to meet you.",
  "is_final": true,
  "confidence": 0.94,
  "processing_time_ms": 128,
  "model_version": "example-v1",
  "protocol_version": "signbridge-model-v1",
  "locale": "en-US",
  "sign_language": "asl",
  "model_profile": "sign-gemma",
  "error": null,
  "engine_mode": "real",
  "segment_id": "s1"
}
```

| HTTP | FastAPI |
| --- | --- |
| 400 | Base64 · Protobuf · session_id · frame_count · model_profile · sign_language |
| 503 | /ready · checkpoint · factory · SIGN_RECOGNITION_PROFILES |
| 500 | recognize() |

## Connect a trained model

The factory receives a checkpoint path and returns an object with the following method. Allow only profiles supported by this model. Omitting the list enables the default profile alone. Mock replies have zero confidence.

```python
def recognize(self, *, chunk, profile) -> tuple[str, float]:
    ...
```

```sh
cd sample/backend/model_server
export SIGN_USE_REAL_MODEL=true
export SIGN_RECOGNITION_ENGINE_FACTORY=my_engine:create_engine
export SIGN_RECOGNITION_CHECKPOINT_PATH=/models/checkpoint
export SIGN_GEMMA_DEFAULT_PROFILE=sign-gemma-ko
export SIGN_RECOGNITION_PROFILES=sign-gemma-ko
.venv/bin/python main.py
```

Replace the sample module and path. Record the model version and bump the protocol for incompatible changes. Legacy mj-sign-model-v1 is normalized to signbridge-model-v1.

[main.py](../../../sample/backend/model_server/main.py) · [recognition_engine.py](../../../sample/backend/model_server/recognition_engine.py) · [Dockerfile.real](../../../sample/backend/model_server/Dockerfile.real)

[Add a language and model](LANGUAGE_MODEL_GUIDE.md) · [Generate signing motion from text or speech](SIGN_SYNTHESIS_DESIGN.md) · [Text refinement with MJ Hub](LLM.md)

---

**Source documents**
[docs/backend/MODEL_PROTOCOL.md](../../../docs/backend/MODEL_PROTOCOL.md) · [sample/backend/model_server/README.md](../../../sample/backend/model_server/README.md)
