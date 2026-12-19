# Run the server and app demo

[한국어](../ko/SIGN_GEMMA_APP_DEMO.md) · **English** · [日本語](../ja/SIGN_GEMMA_APP_DEMO.md) · [简体中文](../zh/SIGN_GEMMA_APP_DEMO.md) · [Français](../fr/SIGN_GEMMA_APP_DEMO.md) · [Deutsch](../de/SIGN_GEMMA_APP_DEMO.md) · [Español](../es/SIGN_GEMMA_APP_DEMO.md)

[User and developer guide](README.md) · [SignBridge](../../../README_en.md)

The web vocabulary tool matches hand movements to isolated Korean Sign Language examples you register. The seven server routes return simulated responses by default. Trained models for continuous signing are not included.

Start each command block in a separate terminal at the repository root.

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

For another target, replace chrome with the ID from `flutter devices`. Select a platform and Model profile, then start sign input. Demo coordinates only produce previews.

| Target | WebSocket |
| --- | --- |
| Android Emulator | ws://10.0.2.2:8080/ws/sign |
| iOS Simulator · Web · macOS · Linux · Windows | ws://127.0.0.1:8080/ws/sign |
| Android · iPhone · iPad | `wss://<host>/ws/sign` |

## Check the connection and troubleshoot

```sh
curl -fsS http://127.0.0.1:8000/ready
curl -fsS http://127.0.0.1:8080/internal/readyz
curl -fsS http://127.0.0.1:8080/api/v2/model-profiles
```

The first command validates the examples offline. The second checks all seven routes and replies against the running mock server. Look for `passed=7 failed=0` in both runs. Measuring recognition accuracy requires real signing videos.

[mock_profiles.json](../mock_profiles.json)

```sh
python3 scripts/run_eval_fixtures.py --fixtures docs/i18n/mock_profiles.json
sample/backend/model_server/.venv/bin/python scripts/run_eval_fixtures.py --fixtures docs/i18n/mock_profiles.json --model-url http://127.0.0.1:8000/api/v2/recognize
```

Recreate the project virtual environment for protobuf version errors. If 8000 is busy, restart both servers with the settings below. On a physical device, use a reachable host instead of localhost and check allowed origins.

```sh
cd sample/backend/model_server
PORT=8001 .venv/bin/python main.py
```

```sh
cd sign/backend/bridge
./gradlew bootRun --args='--spring.profiles.active=signgemma-demo --sign.gpu.base-url=http://127.0.0.1:8001'
```

[Model server protocol](MODEL_PROTOCOL.md) · [Input integration and API/SPI reference](API_SPI_REFERENCE.md) · [Run the web and app samples](SAMPLES.md) · [Operations and verification](OPERATIONS.md)

---

**Source documents**
[docs/backend/SIGN_GEMMA_APP_DEMO.md](../../../docs/backend/SIGN_GEMMA_APP_DEMO.md) · [docs/backend/SIGN_GEMMA_APP_DEMO_KO.md](../../../docs/backend/SIGN_GEMMA_APP_DEMO_KO.md) · [sample/backend/README.md](../../../sample/backend/README.md) · [sample/backend/model_server/README.md](../../../sample/backend/model_server/README.md)
