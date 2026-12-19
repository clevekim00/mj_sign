# 서버와 앱 데모

**한국어** · [English](../en/SIGN_GEMMA_APP_DEMO.md) · [日本語](../ja/SIGN_GEMMA_APP_DEMO.md) · [简体中文](../zh/SIGN_GEMMA_APP_DEMO.md) · [Français](../fr/SIGN_GEMMA_APP_DEMO.md) · [Deutsch](../de/SIGN_GEMMA_APP_DEMO.md) · [Español](../es/SIGN_GEMMA_APP_DEMO.md)

[사용자·개발자 안내서](README.md) · [SignBridge](../../../README_ko.md)

웹 개인 단어장은 직접 등록한 한국수어 단어의 손동작을 비교합니다. 서버의 7개 언어 경로는 기본적으로 모의 응답을 반환합니다. 연속 수어 통역에 필요한 학습 모델은 포함되어 있지 않습니다.

저장소 루트에서 시작합니다. 아래 블록은 각각 새 터미널에서 실행하세요.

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

다른 대상은 `flutter devices`에서 확인한 ID로 chrome을 대체합니다. 샘플에서 플랫폼과 Model profile을 선택하고 수어 입력을 시작하세요. 데모 좌표는 미리보기에만 표시됩니다.

| 실행 대상 | WebSocket |
| --- | --- |
| Android Emulator | ws://10.0.2.2:8080/ws/sign |
| iOS Simulator · Web · macOS · Linux · Windows | ws://127.0.0.1:8080/ws/sign |
| Android · iPhone · iPad | `wss://<host>/ws/sign` |

## 연결 확인과 문제 해결

```sh
curl -fsS http://127.0.0.1:8000/ready
curl -fsS http://127.0.0.1:8080/internal/readyz
curl -fsS http://127.0.0.1:8080/api/v2/model-profiles
```

첫 번째 명령은 예제 형식을, 두 번째 명령은 실행 중인 모의 서버의 7개 경로와 응답을 확인합니다. 성공하면 두 경우 모두 `passed=7 failed=0`이 표시됩니다. 인식 정확도는 실제 수어 영상으로 따로 평가해야 합니다.

[mock_profiles.json](../mock_profiles.json)

```sh
python3 scripts/run_eval_fixtures.py --fixtures docs/i18n/mock_profiles.json
sample/backend/model_server/.venv/bin/python scripts/run_eval_fixtures.py --fixtures docs/i18n/mock_profiles.json --model-url http://127.0.0.1:8000/api/v2/recognize
```

Protobuf 버전 오류가 나면 프로젝트 가상 환경을 다시 만드세요. 포트 8000이 사용 중이면 두 서버를 아래 설정으로 다시 시작합니다. 실기기에서는 기기 자체의 localhost 대신 접근 가능한 호스트를 사용하고 허용 출처를 확인하세요.

```sh
cd sample/backend/model_server
PORT=8001 .venv/bin/python main.py
```

```sh
cd sign/backend/bridge
./gradlew bootRun --args='--spring.profiles.active=signgemma-demo --sign.gpu.base-url=http://127.0.0.1:8001'
```

[모델 서버 통신 규약](MODEL_PROTOCOL.md) · [입력창 통합과 API·SPI](API_SPI_REFERENCE.md) · [웹·앱 샘플 실행](SAMPLES.md) · [운영과 검증](OPERATIONS.md)

---

**관련 원문**
[docs/backend/SIGN_GEMMA_APP_DEMO.md](../../../docs/backend/SIGN_GEMMA_APP_DEMO.md) · [docs/backend/SIGN_GEMMA_APP_DEMO_KO.md](../../../docs/backend/SIGN_GEMMA_APP_DEMO_KO.md) · [sample/backend/README.md](../../../sample/backend/README.md) · [sample/backend/model_server/README.md](../../../sample/backend/model_server/README.md)
