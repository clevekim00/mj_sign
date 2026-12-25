# SignBridge

[한국어](README_ko.md) · [English](README_en.md) · [日本語](README_ja.md) · **简体中文** · [Français](README_fr.md) · [Deutsch](README_de.md) · [Español](README_es.md)

**[用户与开发者指南](docs/i18n/zh/README.md)**

SignBridge 通过 API 提供手语识别模型服务。网页和应用发送手语视频或关键点坐标，接收供用户核对的候选文本。

[手语识别模型服务](sample/backend/model_server/sign_video/README.md) · [FastAPI](sample/backend/model_server/main.py)

**能用语音指令完成的事越来越多，聋人和其他手语使用者也应该能用自己的语言完成同样的事，这才公平。** 说一句话就能设好计时器，而用手语的人却要翻好几层菜单。即使功能相同，使用起来也有差别。我希望缩小这个差距，于是开始了 SignBridge 项目。

[核心理念](docs/i18n/zh/CORE_IDEA.md) · [核心架构](docs/i18n/zh/PROJECT_ARCHITECTURE.md) · [示例](docs/i18n/zh/SAMPLES.md) · [术语表](docs/i18n/zh/GLOSSARY.md)

LinguaSign 在消息框旁提供手语和语音输入按钮。先确认候选词，再编辑消息，需要时可以让设备朗读。

网页版个人词库将手部动作与用户录入的单个韩国手语词进行比对。服务器的七种语言配置默认返回模拟结果。项目不含连续手语翻译所需的训练模型。

两个示例均提供七种界面语言。切换界面语言会保留已选的手语、语音和服务器设置。 听写和朗读支持的语言因浏览器和设备而异。

[输入指南](docs/i18n/zh/SIGN_INPUT_GUIDE.md)

## 快速开始

每个命令块都从仓库根目录开始，在单独的终端中运行。

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

打开终端显示的本地地址，允许使用摄像头并在个人词库中登记一个手语词。此练习无需模型服务器。

## 项目概览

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

[sample/backend/web_app/src/App.tsx](sample/backend/web_app/src/App.tsx)

[sign/embedded/lib/src/sign_recognition_engine.dart](sign/embedded/lib/src/sign_recognition_engine.dart)

[sign/common/schema/landmark.proto](sign/common/schema/landmark.proto)

[sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java](sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java)

[sign/backend/bridge/src/main/java/com/mj/sign/AsyncInferenceService.java](sign/backend/bridge/src/main/java/com/mj/sign/AsyncInferenceService.java)

[sample/backend/model_server/main.py](sample/backend/model_server/main.py)

[sign/backend/bridge/src/main/resources/application.yml](sign/backend/bridge/src/main/resources/application.yml)

[流式传输与错误恢复](docs/i18n/zh/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [切换端侧和服务器识别](docs/i18n/zh/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [从文本或语音生成手语动作](docs/i18n/zh/SIGN_SYNTHESIS_DESIGN.md) · [运维和验证](docs/i18n/zh/OPERATIONS.md)

## 运行与验证

网页版个人词库将手部动作与用户录入的单个韩国手语词进行比对。服务器的七种语言配置默认返回模拟结果。项目不含连续手语翻译所需的训练模型。

每个命令块都从仓库根目录开始，在单独的终端中运行。

## 1. FastAPI · 8000

```sh
./scripts/setup_mock_venv.sh
cd sample/backend/model_server
.venv/bin/python main.py
```

## 2. SignBridge · 8080 · JDK 21

```sh
cd sign/backend/bridge
./gradlew bootRun
```

## 3. Flutter

```sh
cd sample/embedded/flutter_app
flutter pub get
flutter run -d chrome
```

其他设备请用 `flutter devices` 列出的 ID 替换 chrome。选择平台和 Model profile，再开始手语输入。演示坐标仅用于预览。

| 目标 | WebSocket |
| --- | --- |
| Android Emulator | ws://10.0.2.2:8080/ws/sign |
| iOS Simulator · Web · macOS · Linux · Windows | ws://127.0.0.1:8080/ws/sign |
| Android · iPhone · iPad | `wss://<host>/ws/sign` |

## 连接检查与排障

```sh
curl -fsS http://127.0.0.1:8000/ready
curl -fsS http://127.0.0.1:8080/internal/readyz
curl -fsS http://127.0.0.1:8080/api/v2/model-profiles
```

第一条命令离线检查示例格式，第二条检查运行中模拟服务器的七条路由和响应。两次均应显示 `passed=7 failed=0`。识别准确率需使用真实手语视频另行评估。

[mock_profiles.json](docs/i18n/mock_profiles.json)

```sh
python3 scripts/run_eval_fixtures.py --fixtures docs/i18n/mock_profiles.json
sample/backend/model_server/.venv/bin/python scripts/run_eval_fixtures.py --fixtures docs/i18n/mock_profiles.json --model-url http://127.0.0.1:8000/api/v2/recognize
```

如遇 Protobuf 版本错误，请重建项目虚拟环境。若 8000 端口被占用，用以下设置重启两个服务。真机请使用可访问的主机地址并检查允许的来源。

```sh
cd sample/backend/model_server
PORT=8001 .venv/bin/python main.py
```

```sh
cd sign/backend/bridge
./gradlew bootRun --args='--spring.profiles.active=signgemma-demo --sign.gpu.base-url=http://127.0.0.1:8001'
```

[模型服务协议](docs/i18n/zh/MODEL_PROTOCOL.md) · [输入框集成与 API、SPI](docs/i18n/zh/API_SPI_REFERENCE.md) · [运行网页和应用示例](docs/i18n/zh/SAMPLES.md) · [运维和验证](docs/i18n/zh/OPERATIONS.md)

## 输入与示例

- [用手语或语音输入消息](docs/i18n/zh/SIGN_INPUT_GUIDE.md)
- [运行网页和应用示例](docs/i18n/zh/SAMPLES.md)
- [切换端侧和服务器识别](docs/i18n/zh/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md)
- [运行服务器和应用示例](docs/i18n/zh/SIGN_GEMMA_APP_DEMO.md)

## 集成与协议

- [系统架构](docs/i18n/zh/PROJECT_ARCHITECTURE.md)
- [输入框集成与 API、SPI](docs/i18n/zh/API_SPI_REFERENCE.md)
- [流式传输与错误恢复](docs/i18n/zh/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md)
- [模型服务协议](docs/i18n/zh/MODEL_PROTOCOL.md)

## 语言、模型与运维

- [添加语言和模型](docs/i18n/zh/LANGUAGE_MODEL_GUIDE.md)
- [使用 MJ Hub 润色文本](docs/i18n/zh/LLM.md)
- [从文本或语音生成手语动作](docs/i18n/zh/SIGN_SYNTHESIS_DESIGN.md)
- [运维和验证](docs/i18n/zh/OPERATIONS.md)

## 评估与设计记录

- [实现审查与改进顺序](docs/i18n/zh/REVIEW_AND_ENHANCEMENT_PLAN.md)
- [无障碍设计与评估](docs/i18n/zh/SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)
- [SignGemma 调研记录](docs/i18n/zh/SIGN_GEMMA_RESEARCH.md)
- [早期 Gemma 2 开发需求](docs/i18n/zh/PROMPT_LLM_INTEGRATION.md)

## 项目介绍与推广

- [LinguaSign 简介](docs/i18n/zh/PROJECT_PROMOTION.md)
- [社交平台文案草稿](docs/i18n/zh/SOCIAL_POSTS.md)
