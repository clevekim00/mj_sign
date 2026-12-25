# 系统架构

[한국어](../ko/PROJECT_ARCHITECTURE.md) · [English](../en/PROJECT_ARCHITECTURE.md) · [日本語](../ja/PROJECT_ARCHITECTURE.md) · **简体中文** · [Français](../fr/PROJECT_ARCHITECTURE.md) · [Deutsch](../de/PROJECT_ARCHITECTURE.md) · [Español](../es/PROJECT_ARCHITECTURE.md)

[用户与开发者指南](README.md) · [SignBridge](../../../README_zh.md)

[核心理念](CORE_IDEA.md) · [示例](SAMPLES.md) · [术语表](GLOSSARY.md)

SignBridge 通过 API 提供手语识别模型服务。网页和应用发送手语视频或关键点坐标，接收供用户核对的候选文本。

[手语识别模型服务](../../../sample/backend/model_server/README.md) · [KSL / ASL](../../../sample/backend/model_server/sign_video/README.md)

网页从摄像头或文件提取手部坐标。个人词库在浏览器内匹配，服务器模式分批发送坐标。Flutter 宿主应用选择提取器和运行方式。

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

桥接服务校验会话和语言并缓冲帧。HTTP 直接调用模型，队列工作进程通过 HTTP 调用并按请求 ID 关联响应。gRPC 是扩展接口。可选的 LLM 只接收识别后的文本。

## 源码位置

[sample/backend/web_app/src/App.tsx](../../../sample/backend/web_app/src/App.tsx)

[sign/embedded/lib/src/sign_recognition_engine.dart](../../../sign/embedded/lib/src/sign_recognition_engine.dart)

[sign/common/schema/landmark.proto](../../../sign/common/schema/landmark.proto)

[sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java](../../../sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java)

[sign/backend/bridge/src/main/java/com/mj/sign/AsyncInferenceService.java](../../../sign/backend/bridge/src/main/java/com/mj/sign/AsyncInferenceService.java)

[sample/backend/model_server/main.py](../../../sample/backend/model_server/main.py)

[sign/backend/bridge/src/main/resources/application.yml](../../../sign/backend/bridge/src/main/resources/application.yml)

[流式传输与错误恢复](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [切换端侧和服务器识别](DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [从文本或语音生成手语动作](SIGN_SYNTHESIS_DESIGN.md) · [运维和验证](OPERATIONS.md)

---

**原始文档**
[docs/backend/PROJECT_ARCHITECTURE.md](../../../docs/backend/PROJECT_ARCHITECTURE.md) · [docs/backend/PROJECT_ARCHITECTURE_KO.md](../../../docs/backend/PROJECT_ARCHITECTURE_KO.md) · [sign/backend/README.md](../../../sign/backend/README.md) · [sign/common/README.md](../../../sign/common/README.md)
