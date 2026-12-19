# 모델 서버 통신 규약

**한국어** · [English](../en/MODEL_PROTOCOL.md) · [日本語](../ja/MODEL_PROTOCOL.md) · [简体中文](../zh/MODEL_PROTOCOL.md) · [Français](../fr/MODEL_PROTOCOL.md) · [Deutsch](../de/MODEL_PROTOCOL.md) · [Español](../es/MODEL_PROTOCOL.md)

[사용자·개발자 안내서](README.md) · [SignBridge](../../../README_ko.md)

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

브리지의 목록은 라우팅 설정입니다. 모델 서버의 `/ready`에서 mode와 loaded_profiles를 별도로 확인합니다. 등록되지 않았거나 조합이 맞지 않으면 REST 합성은 400, WebSocket은 unsupported-profile 후 연결 종료입니다.

## POST /api/v2/recognize

아래 예시의 protobuf_b64는 실제 ClientStreamChunk를 직렬화한 Base64로 바꿉니다. 세션 ID와 프레임 개수는 본문과 일치해야 합니다. 필드 이름은 HTTP와 큐에서 동일합니다.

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

## 실제 모델 연결

팩토리는 체크포인트 경로를 받고 다음 메서드를 가진 객체를 반환합니다. 지정한 모델이 실제 지원하는 프로필만 허용하세요. 생략 시 기본 프로필 하나만 활성화됩니다. 모의 응답은 신뢰도가 0입니다.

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

예시 모듈과 경로를 교체하세요. 모델 버전을 기록하고 호환되지 않는 변경은 프로토콜 버전을 올립니다. 기존 mj-sign-model-v1은 signbridge-model-v1로 정규화됩니다.

[main.py](../../../sample/backend/model_server/main.py) · [recognition_engine.py](../../../sample/backend/model_server/recognition_engine.py) · [Dockerfile.real](../../../sample/backend/model_server/Dockerfile.real)

[언어와 모델 추가](LANGUAGE_MODEL_GUIDE.md) · [텍스트·음성에서 수어 동작으로](SIGN_SYNTHESIS_DESIGN.md) · [MJ Hub와 문장 보정](LLM.md)

---

**관련 원문**
[docs/backend/MODEL_PROTOCOL.md](../../../docs/backend/MODEL_PROTOCOL.md) · [sample/backend/model_server/README.md](../../../sample/backend/model_server/README.md)
