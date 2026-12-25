# 시스템 구조

**한국어** · [English](../en/PROJECT_ARCHITECTURE.md) · [日本語](../ja/PROJECT_ARCHITECTURE.md) · [简体中文](../zh/PROJECT_ARCHITECTURE.md) · [Français](../fr/PROJECT_ARCHITECTURE.md) · [Deutsch](../de/PROJECT_ARCHITECTURE.md) · [Español](../es/PROJECT_ARCHITECTURE.md)

[사용자·개발자 안내서](README.md) · [SignBridge](../../../README_ko.md)

[핵심 아이디어](CORE_IDEA.md) · [샘플](SAMPLES.md) · [용어 정리](GLOSSARY.md)

SignBridge는 수어 인식 모델을 API로 제공합니다. 웹과 앱은 수어 영상이나 동작 좌표를 보내고, 사용자가 확인할 수 있는 텍스트 후보를 받습니다.

[수어 인식 모델 서빙](../../../sample/backend/model_server/README.md) · [KSL / ASL](../../../sample/backend/model_server/sign_video/README.md)

웹은 카메라 또는 파일에서 손 좌표를 추출합니다. 개인 단어장은 브라우저에서 비교하고 서버 모드는 좌표 묶음을 전송합니다. Flutter에서는 앱이 추출기와 실행 방식을 선택합니다.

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

브리지는 세션과 언어를 검증하고 프레임을 모읍니다. HTTP는 모델에 직접 연결하고 큐 워커는 HTTP 호출 후 요청 ID에 맞춰 응답을 반환합니다. gRPC는 확장용입니다. LLM은 선택 사항이며 수어 인식 후 텍스트만 처리합니다.

## 코드 위치

[sample/backend/web_app/src/App.tsx](../../../sample/backend/web_app/src/App.tsx)

[sign/embedded/lib/src/sign_recognition_engine.dart](../../../sign/embedded/lib/src/sign_recognition_engine.dart)

[sign/common/schema/landmark.proto](../../../sign/common/schema/landmark.proto)

[sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java](../../../sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java)

[sign/backend/bridge/src/main/java/com/mj/sign/AsyncInferenceService.java](../../../sign/backend/bridge/src/main/java/com/mj/sign/AsyncInferenceService.java)

[sample/backend/model_server/main.py](../../../sample/backend/model_server/main.py)

[sign/backend/bridge/src/main/resources/application.yml](../../../sign/backend/bridge/src/main/resources/application.yml)

[실시간 전송과 오류 복구](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [기기 내 인식과 서버 인식 전환](DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [텍스트·음성에서 수어 동작으로](SIGN_SYNTHESIS_DESIGN.md) · [운영과 검증](OPERATIONS.md)

---

**관련 원문**
[docs/backend/PROJECT_ARCHITECTURE.md](../../../docs/backend/PROJECT_ARCHITECTURE.md) · [docs/backend/PROJECT_ARCHITECTURE_KO.md](../../../docs/backend/PROJECT_ARCHITECTURE_KO.md) · [sign/backend/README.md](../../../sign/backend/README.md) · [sign/common/README.md](../../../sign/common/README.md)
