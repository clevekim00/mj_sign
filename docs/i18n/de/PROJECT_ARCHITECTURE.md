# Systemarchitektur

[한국어](../ko/PROJECT_ARCHITECTURE.md) · [English](../en/PROJECT_ARCHITECTURE.md) · [日本語](../ja/PROJECT_ARCHITECTURE.md) · [简体中文](../zh/PROJECT_ARCHITECTURE.md) · [Français](../fr/PROJECT_ARCHITECTURE.md) · **Deutsch** · [Español](../es/PROJECT_ARCHITECTURE.md)

[Handbuch für Anwender und Entwickler](README.md) · [SignBridge](../../../README_de.md)

[Grundidee](CORE_IDEA.md) · [Beispiele](SAMPLES.md) · [Glossar](GLOSSARY.md)

SignBridge stellt Modelle zur Gebärdenspracherkennung über eine API bereit. Apps senden Videos oder Koordinaten von Bewegungspunkten und erhalten Textvorschläge zur Prüfung.

[Modelle zur Gebärdenspracherkennung bereitstellen](../../../sample/backend/model_server/README.md) · [KSL / ASL](../../../sample/backend/model_server/sign_video/README.md)

Der Webclient ermittelt Handkoordinaten aus Kamera oder Datei. Das Wörterbuch vergleicht sie im Browser. Der Servermodus übermittelt sie in Stapeln. Die Flutter-App wählt Extraktor und Laufzeitumgebung.

```mermaid
flowchart TD
    A[React] --> B[MediaPipe]
    B --> C[DTW]
    B --> D[WebSocket]
    E[SignInputKit] --> D
    E --> F[EmbeddedSignRecognitionEngine]
    D --> G[SignBridge]
    G --> H[HTTP]
    G --> I[Kafka / RabbitMQ]
    I --> J[QueueWorkerBackend]
    J --> K[FastAPI]
    H --> K
    K --> L[TranslationResult]
    L --> M[MJ Hub / Ollama]
```

Die Bridge prüft Sitzung und Sprache und puffert Frames. HTTP ruft das Modell direkt auf. Worker nutzen HTTP und ordnen Antworten über die Anfrage-ID zu. gRPC ist als Erweiterung vorgesehen. Das optionale Sprachmodell erhält nur den erkannten Text.

## Quellverzeichnisse

[sample/backend/web_app/src/App.tsx](../../../sample/backend/web_app/src/App.tsx)

[sign/embedded/lib/src/sign_recognition_engine.dart](../../../sign/embedded/lib/src/sign_recognition_engine.dart)

[sign/common/schema/landmark.proto](../../../sign/common/schema/landmark.proto)

[sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java](../../../sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java)

[sign/backend/bridge/src/main/java/com/mj/sign/AsyncInferenceService.java](../../../sign/backend/bridge/src/main/java/com/mj/sign/AsyncInferenceService.java)

[sample/backend/model_server/main.py](../../../sample/backend/model_server/main.py)

[sign/backend/bridge/src/main/resources/application.yml](../../../sign/backend/bridge/src/main/resources/application.yml)

[Streaming und Fehlerbehebung](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [Zwischen lokaler Erkennung und Server wechseln](DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [Gebärden aus Text oder Sprache erzeugen](SIGN_SYNTHESIS_DESIGN.md) · [Betrieb und Prüfung](OPERATIONS.md)

---

**Originaldokumente**
[docs/backend/PROJECT_ARCHITECTURE.md](../../../docs/backend/PROJECT_ARCHITECTURE.md) · [docs/backend/PROJECT_ARCHITECTURE_KO.md](../../../docs/backend/PROJECT_ARCHITECTURE_KO.md) · [sign/backend/README.md](../../../sign/backend/README.md) · [sign/common/README.md](../../../sign/common/README.md)
