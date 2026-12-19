# Protocolo del servidor de modelos

[한국어](../ko/MODEL_PROTOCOL.md) · [English](../en/MODEL_PROTOCOL.md) · [日本語](../ja/MODEL_PROTOCOL.md) · [简体中文](../zh/MODEL_PROTOCOL.md) · [Français](../fr/MODEL_PROTOCOL.md) · [Deutsch](../de/MODEL_PROTOCOL.md) · **Español**

[Guía de uso y desarrollo](README.md) · [SignBridge](../../../README_es.md)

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

El catálogo muestra rutas configuradas. Comprueba mode y loaded_profiles en `/ready` del servidor de modelos. Los perfiles desconocidos o incompatibles provocan HTTP 400 en síntesis REST o unsupported-profile y cierre del WebSocket.

## POST /api/v2/recognize

Sustituye protobuf_b64 por un ClientStreamChunk serializado y codificado en Base64. La sesión y el número de fotogramas deben coincidir con el contenido. Conserva los campos en HTTP y en cola.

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

## Conectar un modelo entrenado

La fábrica recibe la ruta de los pesos y devuelve un objeto con este método. Permite solo perfiles admitidos por el modelo. Si omites la lista se activa únicamente el predeterminado. La confianza simulada es cero.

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

Adapta el módulo y la ruta. Registra la versión del modelo y aumenta la del protocolo ante cambios incompatibles. El antiguo mj-sign-model-v1 se normaliza a signbridge-model-v1.

[main.py](../../../sample/backend/model_server/main.py) · [recognition_engine.py](../../../sample/backend/model_server/recognition_engine.py) · [Dockerfile.real](../../../sample/backend/model_server/Dockerfile.real)

[Añadir un idioma y un modelo](LANGUAGE_MODEL_GUIDE.md) · [Generar movimientos de signos a partir de texto o voz](SIGN_SYNTHESIS_DESIGN.md) · [Revisión del texto con MJ Hub](LLM.md)

---

**Documentos originales**
[docs/backend/MODEL_PROTOCOL.md](../../../docs/backend/MODEL_PROTOCOL.md) · [sample/backend/model_server/README.md](../../../sample/backend/model_server/README.md)
