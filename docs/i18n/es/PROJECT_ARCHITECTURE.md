# Arquitectura del sistema

[한국어](../ko/PROJECT_ARCHITECTURE.md) · [English](../en/PROJECT_ARCHITECTURE.md) · [日本語](../ja/PROJECT_ARCHITECTURE.md) · [简体中文](../zh/PROJECT_ARCHITECTURE.md) · [Français](../fr/PROJECT_ARCHITECTURE.md) · [Deutsch](../de/PROJECT_ARCHITECTURE.md) · **Español**

[Guía de uso y desarrollo](README.md) · [SignBridge](../../../README_es.md)

[Idea central](CORE_IDEA.md) · [Ejemplos](SAMPLES.md) · [Glosario](GLOSSARY.md)

SignBridge ofrece modelos de reconocimiento de lengua de signos mediante una API. Las aplicaciones envían vídeos o coordenadas de puntos clave y reciben texto para que lo revise el usuario.

[Servicio de modelos de reconocimiento de signos](../../../sample/backend/model_server/README.md) · [KSL / ASL](../../../sample/backend/model_server/sign_video/README.md)

El cliente web extrae coordenadas de las manos de la cámara o un archivo. El vocabulario personal compara en el navegador. El modo servidor envía lotes de coordenadas. La aplicación Flutter elige el extractor y el motor.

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

El puente valida la sesión y el idioma y acumula fotogramas. HTTP llama al modelo directamente. Los procesos de cola realizan la llamada HTTP y asocian las respuestas por ID de solicitud. gRPC es un punto de extensión. El LLM opcional recibe solo el texto reconocido.

## Ubicación del código

[sample/backend/web_app/src/App.tsx](../../../sample/backend/web_app/src/App.tsx)

[sign/embedded/lib/src/sign_recognition_engine.dart](../../../sign/embedded/lib/src/sign_recognition_engine.dart)

[sign/common/schema/landmark.proto](../../../sign/common/schema/landmark.proto)

[sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java](../../../sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java)

[sign/backend/bridge/src/main/java/com/mj/sign/AsyncInferenceService.java](../../../sign/backend/bridge/src/main/java/com/mj/sign/AsyncInferenceService.java)

[sample/backend/model_server/main.py](../../../sample/backend/model_server/main.py)

[sign/backend/bridge/src/main/resources/application.yml](../../../sign/backend/bridge/src/main/resources/application.yml)

[Transmisión y recuperación de errores](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [Alternar entre reconocimiento local y remoto](DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [Generar movimientos de signos a partir de texto o voz](SIGN_SYNTHESIS_DESIGN.md) · [Operación y verificación](OPERATIONS.md)

---

**Documentos originales**
[docs/backend/PROJECT_ARCHITECTURE.md](../../../docs/backend/PROJECT_ARCHITECTURE.md) · [docs/backend/PROJECT_ARCHITECTURE_KO.md](../../../docs/backend/PROJECT_ARCHITECTURE_KO.md) · [sign/backend/README.md](../../../sign/backend/README.md) · [sign/common/README.md](../../../sign/common/README.md)
