# 运行服务器和应用示例

[한국어](../ko/SIGN_GEMMA_APP_DEMO.md) · [English](../en/SIGN_GEMMA_APP_DEMO.md) · [日本語](../ja/SIGN_GEMMA_APP_DEMO.md) · **简体中文** · [Français](../fr/SIGN_GEMMA_APP_DEMO.md) · [Deutsch](../de/SIGN_GEMMA_APP_DEMO.md) · [Español](../es/SIGN_GEMMA_APP_DEMO.md)

[用户与开发者指南](README.md) · [SignBridge](../../../README_zh.md)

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

[mock_profiles.json](../mock_profiles.json)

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

[模型服务协议](MODEL_PROTOCOL.md) · [输入框集成与 API、SPI](API_SPI_REFERENCE.md) · [运行网页和应用示例](SAMPLES.md) · [运维和验证](OPERATIONS.md)

---

**原始文档**
[docs/backend/SIGN_GEMMA_APP_DEMO.md](../../../docs/backend/SIGN_GEMMA_APP_DEMO.md) · [docs/backend/SIGN_GEMMA_APP_DEMO_KO.md](../../../docs/backend/SIGN_GEMMA_APP_DEMO_KO.md) · [sample/backend/README.md](../../../sample/backend/README.md) · [sample/backend/model_server/README.md](../../../sample/backend/model_server/README.md)
