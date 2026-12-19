# 模型服务协议

[한국어](../ko/MODEL_PROTOCOL.md) · [English](../en/MODEL_PROTOCOL.md) · [日本語](../ja/MODEL_PROTOCOL.md) · **简体中文** · [Français](../fr/MODEL_PROTOCOL.md) · [Deutsch](../de/MODEL_PROTOCOL.md) · [Español](../es/MODEL_PROTOCOL.md)

[用户与开发者指南](README.md) · [SignBridge](../../../README_zh.md)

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

桥接服务列出已配置的路由。请另查模型服务器 `/ready` 的 mode 与 loaded_profiles。未注册或不匹配时，REST 合成返回 400，WebSocket 发送 unsupported-profile 后断开。

## POST /api/v2/recognize

用序列化并经 Base64 编码的 ClientStreamChunk 替换示例中的 protobuf_b64。会话 ID 和帧数必须与载荷一致。HTTP 和队列使用相同字段名。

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

## 接入已训练模型

工厂接收检查点路径并返回具有以下方法的对象。只允许此模型支持的配置。省略列表时仅启用默认配置。模拟响应置信度为 0。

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

替换示例模块和路径。记录模型版本，发生不兼容变更时升级协议版本。旧 mj-sign-model-v1 会归一化为 signbridge-model-v1。

[main.py](../../../sample/backend/model_server/main.py) · [recognition_engine.py](../../../sample/backend/model_server/recognition_engine.py) · [Dockerfile.real](../../../sample/backend/model_server/Dockerfile.real)

[添加语言和模型](LANGUAGE_MODEL_GUIDE.md) · [从文本或语音生成手语动作](SIGN_SYNTHESIS_DESIGN.md) · [使用 MJ Hub 润色文本](LLM.md)

---

**原始文档**
[docs/backend/MODEL_PROTOCOL.md](../../../docs/backend/MODEL_PROTOCOL.md) · [sample/backend/model_server/README.md](../../../sample/backend/model_server/README.md)
