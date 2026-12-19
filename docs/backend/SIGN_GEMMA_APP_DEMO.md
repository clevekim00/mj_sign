# SignGemma Spring Boot + Cross-Platform App Demo

[한국어](../i18n/ko/SIGN_GEMMA_APP_DEMO.md) · [English](../i18n/en/SIGN_GEMMA_APP_DEMO.md) · [日本語](../i18n/ja/SIGN_GEMMA_APP_DEMO.md) · [简体中文](../i18n/zh/SIGN_GEMMA_APP_DEMO.md) · [Français](../i18n/fr/SIGN_GEMMA_APP_DEMO.md) · [Deutsch](../i18n/de/SIGN_GEMMA_APP_DEMO.md) · [Español](../i18n/es/SIGN_GEMMA_APP_DEMO.md)

This guide explains the runnable demo that connects a Spring Boot SignBridge
application to Web, iOS, iPad, Android, Windows, macOS, and Linux Flutter
samples. Because official SignGemma checkpoints and input specs are not publicly
verified yet, the demo treats `model_profile=sign-gemma` as a
SignGemma-compatible ASL serving profile.

Korean version: [SIGN_GEMMA_APP_DEMO_KO.md](./SIGN_GEMMA_APP_DEMO_KO.md)

## Architecture Reference

The shared runtime architecture and SignGemma-compatible flow are documented in
[PROJECT_ARCHITECTURE.md](./PROJECT_ARCHITECTURE.md). The Korean architecture
reference is [PROJECT_ARCHITECTURE_KO.md](./PROJECT_ARCHITECTURE_KO.md).

## Demo Topology

```mermaid
graph TD
    A["Flutter app: Web/iOS/iPad/Android/Windows/macOS/Linux"] -->|"protobuf landmarks over WebSocket"| B["Spring Boot SignBridge"]
    B -->|"GpuInferenceRequest"| C["sign_gemma_mock FastAPI"]
    C -->|"ASL text result"| B
    B --> A
    A -->|"Text or transcript over HTTP"| D["Spring Boot T2S / STS API"]
    D -->|"SignPlan + landmark motion"| A
```

## Demo Goals

- Let the Spring Boot application receive and route `model_profile=sign-gemma`.
- Let every Flutter platform sample use the same API contract.
- Validate S2T through WebSocket protobuf landmark streaming.
- Validate T2S and STS through Spring Boot HTTP endpoints and mock
  `SignPlan + landmark motion` playback.
- Keep the adapter boundary stable so an official SignGemma-compatible serving
  backend can replace `sign_gemma_mock` later.

## Run The Demo

1. Start the SignGemma-compatible mock server.

```bash
./scripts/setup_mock_venv.sh
cd sample/backend/model_server
PORT=8001 .venv/bin/python main.py
```

2. Start the Spring Boot bridge.

```bash
cd sign/backend/bridge
./gradlew bootRun --args='--spring.profiles.active=signgemma-demo --sign.gpu.base-url=http://127.0.0.1:8001'
```

3. Start a Flutter sample.

```bash
cd sample/embedded/flutter_app
flutter run -d chrome
```

To run the browser sample through the web-server device:

```bash
cd sample/embedded/flutter_app
flutter run -d web-server --web-hostname 127.0.0.1 --web-port 8090
```

Then open `http://127.0.0.1:8090`.

## Platform Commands

| Target | Command |
| --- | --- |
| Web | `flutter run -d chrome` |
| Android | `flutter run -d android` |
| iOS | `flutter run -d ios` |
| iPad | `flutter run -d <ipad-device-id>` |
| Windows | `flutter run -d windows` |
| macOS / OSX | `flutter run -d macos` |
| Linux | `flutter run -d linux` |

## App Walkthrough

1. Select a target in `Choose a platform sample`.
2. Check the `Bridge connection` WebSocket URL.
   - Android emulator: `ws://10.0.2.2:8080/ws/sign`
   - Web, desktop, and iOS simulator on the same machine:
     `ws://127.0.0.1:8080/ws/sign`
   - Physical devices: use the host machine LAN IP.
3. Use `Model profile` to load `/api/v2/model-profiles` and choose the active
   locale/sign-language/model route.
4. The `SlrInputWidget` sends demo landmark frames to Spring Boot `/ws/sign`.
5. Mock SignGemma-compatible S2T results appear in `Recognized text`.
6. Enter a sentence or speech transcript in `SignGemma T2S / STS`.
7. Press `Text to Sign` or `Speech to Sign`.
8. `SignOutputWidget` plays the returned landmark motion.

## API Checks

Spring Boot readiness:

```bash
curl -fsS http://127.0.0.1:8080/internal/readyz
```

Full Docker HTTP stack verification:

```bash
./scripts/verify_docker_http_stack.sh
```

Supported model profiles:

```bash
curl -fsS http://127.0.0.1:8080/api/v2/model-profiles
```

Interactive OpenAPI examples are available at
`http://localhost:8080/swagger-ui.html`. The generated contract includes sample
payloads for profile discovery, readiness, T2S, and STS.

The Flutter sample also shows these checks in the `Bridge diagnostics` panel.
It keeps bundled profile fallback data when Spring Boot is offline and reports
the health/readiness failure reason next to the endpoint links.
The `SignBridge Stream` widget also retries WebSocket connections with
exponential backoff in the sample app.

Prometheus metrics:

```bash
curl -fsS http://127.0.0.1:8080/internal/metrics.prometheus
```

Docker-free Spring/OpenAPI smoke:

```bash
./scripts/setup_mock_venv.sh
./scripts/verify_spring_openapi_smoke.sh
```

Unsupported profile policy:

```bash
curl -i -sS \
  -H 'Content-Type: application/json' \
  -d '{"session_id":"bad-profile","text":"hello","locale":"en-US","sign_language":"asl","model_profile":"custom-model"}' \
  http://127.0.0.1:8080/api/v2/sign/synthesize
```

Expected result: HTTP 400. WebSocket clients receive an `unsupported-profile`
error event and the connection closes.

Text-to-Sign:

```bash
curl -fsS \
  -H 'Content-Type: application/json' \
  -d '{"session_id":"demo-t2s","text":"I need help tomorrow.","locale":"en-US","sign_language":"asl","model_profile":"sign-gemma"}' \
  http://127.0.0.1:8080/api/v2/sign/synthesize
```

Speech-to-Sign transcript:

```bash
curl -fsS \
  -H 'Content-Type: application/json' \
  -d '{"session_id":"demo-sts","transcript":"I need help tomorrow.","locale":"en-US","sign_language":"asl","model_profile":"sign-gemma"}' \
  http://127.0.0.1:8080/api/v2/speech/sign
```

## Fixture Evaluation

The first command validates the examples offline. The second checks all seven routes and replies against the running mock server. Look for `passed=7 failed=0` in both runs. Measuring recognition accuracy requires real signing videos.

Offline validation:

```bash
python3 scripts/run_eval_fixtures.py --fixtures docs/i18n/mock_profiles.json
```

Run against the mock model server:

```bash
sample/backend/model_server/.venv/bin/python scripts/run_eval_fixtures.py --fixtures docs/i18n/mock_profiles.json \
  --model-url http://127.0.0.1:8001/api/v2/recognize
```

Fixture data lives in [mock_profiles.json](../i18n/mock_profiles.json).

## Current Limits

- The demo does not load official SignGemma weights.
- `sign_gemma_mock` is a contract-validation backend for the ASL/English
  `sign-gemma` profile until an official model card and artifact are available.
- The production camera landmark extractor remains an explicit replacement
  point for the current `DemoLandmarkFrameSource`.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Spring Boot readiness is `DOWN` | Confirm the mock server port and `sign.gpu.base-url` match |
| Mock server fails with protobuf runtime version errors | Run `./scripts/setup_mock_venv.sh`; the smoke script automatically uses `sample/backend/model_server/.venv` when present |
| Android emulator cannot connect | Use `10.0.2.2` instead of `127.0.0.1` |
| Physical phone/tablet cannot connect | Check host LAN IP, same Wi-Fi, and firewall rules |
| Browser camera permission fails | Use localhost or an HTTPS secure origin |
| T2S/STS preview is empty | Check `motion.frames` in the Spring Boot synthesis response |
