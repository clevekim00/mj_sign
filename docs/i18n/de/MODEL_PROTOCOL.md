# Protokoll des Modellservers

[한국어](../ko/MODEL_PROTOCOL.md) · [English](../en/MODEL_PROTOCOL.md) · [日本語](../ja/MODEL_PROTOCOL.md) · [简体中文](../zh/MODEL_PROTOCOL.md) · [Français](../fr/MODEL_PROTOCOL.md) · **Deutsch** · [Español](../es/MODEL_PROTOCOL.md)

[Handbuch für Anwender und Entwickler](README.md) · [SignBridge](../../../README_de.md)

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

Die Bridge listet konfigurierte Routen auf. Prüfen Sie mode und loaded_profiles am Modellserver unter `/ready`. Unbekannte oder unpassende Profile führen bei REST-Synthese zu HTTP 400 und beim WebSocket zu unsupported-profile mit Verbindungsende.

## POST /api/v2/recognize

Ersetzen Sie protobuf_b64 durch einen serialisierten, Base64-kodierten ClientStreamChunk. Sitzungs-ID und Bildanzahl müssen zum Inhalt passen. HTTP und Warteschlangen verwenden dieselben Feldnamen.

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

## Trainiertes Modell anbinden

Die Factory erhält den Pfad zum Modell und liefert ein Objekt mit folgender Methode. Erlauben Sie nur unterstützte Profile. Ohne Liste ist nur das Standardprofil aktiv. Simulierte Antworten haben den Wert 0.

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

Passen Sie Modul und Pfad an. Dokumentieren Sie die Modellversion und erhöhen Sie die Protokollversion bei inkompatiblen Änderungen. Das alte mj-sign-model-v1 wird zu signbridge-model-v1 normalisiert.

[main.py](../../../sample/backend/model_server/main.py) · [recognition_engine.py](../../../sample/backend/model_server/recognition_engine.py) · [Dockerfile.real](../../../sample/backend/model_server/Dockerfile.real)

[Sprache und Modell hinzufügen](LANGUAGE_MODEL_GUIDE.md) · [Gebärden aus Text oder Sprache erzeugen](SIGN_SYNTHESIS_DESIGN.md) · [Textkorrektur mit MJ Hub](LLM.md)

---

**Originaldokumente**
[docs/backend/MODEL_PROTOCOL.md](../../../docs/backend/MODEL_PROTOCOL.md) · [sample/backend/model_server/README.md](../../../sample/backend/model_server/README.md)
