# System architecture

[한국어](../ko/PROJECT_ARCHITECTURE.md) · **English** · [日本語](../ja/PROJECT_ARCHITECTURE.md) · [简体中文](../zh/PROJECT_ARCHITECTURE.md) · [Français](../fr/PROJECT_ARCHITECTURE.md) · [Deutsch](../de/PROJECT_ARCHITECTURE.md) · [Español](../es/PROJECT_ARCHITECTURE.md)

[User and developer guide](README.md) · [SignBridge](../../../README_en.md)

[Core idea](CORE_IDEA.md) · [Samples](SAMPLES.md) · [Glossary](GLOSSARY.md)

SignBridge serves sign recognition models through an API. Web and mobile apps submit sign videos or landmarks and receive suggested text for the user to review.

[Serving sign recognition models](../../../sample/backend/model_server/README.md) · [KSL / ASL](../../../sample/backend/model_server/sign_video/README.md)

The web client extracts hand coordinates from the camera or a file. Personal matching runs in the browser. Server mode sends batches of coordinates. A Flutter host chooses its extractor and runtime.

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

The bridge validates sessions and language, then buffers frames. HTTP contacts the model directly. Queue workers call HTTP and correlate replies by request ID. gRPC is an extension point. Optional LLM refinement receives only text after recognition.

## Source map

[sample/backend/web_app/src/App.tsx](../../../sample/backend/web_app/src/App.tsx)

[sign/embedded/lib/src/sign_recognition_engine.dart](../../../sign/embedded/lib/src/sign_recognition_engine.dart)

[sign/common/schema/landmark.proto](../../../sign/common/schema/landmark.proto)

[sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java](../../../sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java)

[sign/backend/bridge/src/main/java/com/mj/sign/AsyncInferenceService.java](../../../sign/backend/bridge/src/main/java/com/mj/sign/AsyncInferenceService.java)

[sample/backend/model_server/main.py](../../../sample/backend/model_server/main.py)

[sign/backend/bridge/src/main/resources/application.yml](../../../sign/backend/bridge/src/main/resources/application.yml)

[Streaming and error recovery](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [Switch between on-device and server recognition](DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [Generate signing motion from text or speech](SIGN_SYNTHESIS_DESIGN.md) · [Operations and verification](OPERATIONS.md)

---

**Source documents**
[docs/backend/PROJECT_ARCHITECTURE.md](../../../docs/backend/PROJECT_ARCHITECTURE.md) · [docs/backend/PROJECT_ARCHITECTURE_KO.md](../../../docs/backend/PROJECT_ARCHITECTURE_KO.md) · [sign/backend/README.md](../../../sign/backend/README.md) · [sign/common/README.md](../../../sign/common/README.md)
