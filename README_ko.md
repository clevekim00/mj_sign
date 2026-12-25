# SignBridge

**한국어** · [English](README_en.md) · [日本語](README_ja.md) · [简体中文](README_zh.md) · [Français](README_fr.md) · [Deutsch](README_de.md) · [Español](README_es.md)

**[사용자·개발자 안내서](docs/i18n/ko/README.md)**

SignBridge는 수어 인식 모델을 API로 제공합니다. 웹과 앱은 수어 영상이나 동작 좌표를 보내고, 사용자가 확인할 수 있는 텍스트 후보를 받습니다.

[수어 인식 모델 서빙](sample/backend/model_server/sign_video/README.md) · [FastAPI](sample/backend/model_server/main.py)

**음성 명령으로 할 수 있는 일이 늘어날수록, 농인과 수어 사용자도 같은 일을 자신의 언어로 할 수 있어야 공평합니다.** 말 한마디로 타이머를 맞출 수 있는데 수어를 쓰는 사람은 여러 메뉴를 거쳐야 한다면, 같은 기능이 있어도 경험은 다릅니다. 그 차이를 조금이라도 줄이고 싶어 SignBridge를 시작했습니다.

[핵심 아이디어](docs/i18n/ko/CORE_IDEA.md) · [핵심 구조](docs/i18n/ko/PROJECT_ARCHITECTURE.md) · [샘플](docs/i18n/ko/SAMPLES.md) · [용어 정리](docs/i18n/ko/GLOSSARY.md)

수어 영상 서버, 웹 입력창과 스튜디오에서 7개 화면 언어를 선택할 수 있습니다. 화면 언어와 모델이 인식하는 수어는 따로 설정합니다.

**수어로 입력하고 확인한 뒤, 원할 때 소리 내어 읽습니다.** 웹에서는 직접 등록한 한국수어 단어를 손동작과 비교합니다. 서버의 7개 언어 경로는 기본적으로 모의 응답을 사용하며 연속 수어 통역에는 별도 모델이 필요합니다.

[기능 검토와 웹·앱 연동 방법](docs/SIGN_INPUT_GUIDE.md) · [Facebook · X · Threads 게시글 7개 언어](docs/SOCIAL_POSTS.md)

이 프로젝트는 수어 인식을 위한 클라우드 지향 V2 파이프라인 프로토타입입니다.

- 플랫폼/제품 브랜딩: LinguaSign 제품을 구동하는 SignBridge 플랫폼
- SDK 브랜드: SignInputKit, 현재 package 이름은 `slr_input_kit` 유지
- Flutter 클라이언트 플러그인: `sign/embedded/`
- Spring Boot 브릿지: `sign/backend/bridge/`
- Python mock GPU 서버: `sample/backend/model_server/`
- 공용 protobuf 스키마: `sign/common/schema/`
- 프로젝트 홍보 문서: [`PROJECT_PROMOTION_KO.md`](./docs/embedded/PROJECT_PROMOTION_KO.md) / [`PROJECT_PROMOTION_EN.md`](./docs/embedded/PROJECT_PROMOTION_EN.md)
- 프로젝트 아키텍처: [`PROJECT_ARCHITECTURE_KO.md`](./docs/backend/PROJECT_ARCHITECTURE_KO.md) / [`PROJECT_ARCHITECTURE.md`](./docs/backend/PROJECT_ARCHITECTURE.md)
- SignGemma 앱 예제 가이드: [`SIGN_GEMMA_APP_DEMO_KO.md`](./docs/backend/SIGN_GEMMA_APP_DEMO_KO.md) / [`SIGN_GEMMA_APP_DEMO.md`](./docs/backend/SIGN_GEMMA_APP_DEMO.md)
- API / SPI Reference: [`API_SPI_REFERENCE.md`](./docs/backend/API_SPI_REFERENCE.md)
- BE-Model 표준 프로토콜: [`MODEL_PROTOCOL.md`](./docs/backend/MODEL_PROTOCOL.md)
- T2S / STS 설계 문서: [`SIGN_SYNTHESIS_DESIGN_KO.md`](./docs/backend/SIGN_SYNTHESIS_DESIGN_KO.md) / [`SIGN_SYNTHESIS_DESIGN.md`](./docs/backend/SIGN_SYNTHESIS_DESIGN.md)
- 언어별 모델 추가 가이드: [`LANGUAGE_MODEL_GUIDE.md`](./docs/backend/LANGUAGE_MODEL_GUIDE.md)
- SignGemma 조사 노트: [`SIGN_GEMMA_RESEARCH_KO.md`](./docs/embedded/SIGN_GEMMA_RESEARCH_KO.md) / [`SIGN_GEMMA_RESEARCH.md`](./docs/embedded/SIGN_GEMMA_RESEARCH.md)

## Project Architecture / 프로젝트 아키텍처

공통 런타임 구조와 SignGemma-compatible 예제 흐름은 [PROJECT_ARCHITECTURE_KO.md](docs/backend/PROJECT_ARCHITECTURE_KO.md)에 정리되어 있습니다. 영문판은 [PROJECT_ARCHITECTURE.md](docs/backend/PROJECT_ARCHITECTURE.md)입니다. Spring Boot + cross-platform app 실행 가이드는 [SIGN_GEMMA_APP_DEMO_KO.md](docs/backend/SIGN_GEMMA_APP_DEMO_KO.md), 영문판은 [SIGN_GEMMA_APP_DEMO.md](docs/backend/SIGN_GEMMA_APP_DEMO.md)를 참고하세요.

## 현재 아키텍처

```mermaid
graph TD
    A["SignInputKit SDK / slr_input_kit"] -->|"protobuf 랜드마크 프레임"| B["Spring Boot SignBridge backend / sign_bridge"]
    B --> C["세션 버퍼 + idle timeout flush"]
    C --> D["비동기 추론 디스패처"]
    D --> E{"추론 provider"}
    E -->|"http"| F["HTTP GPU serving client"]
    E -->|"grpc"| G["gRPC 확장 포인트"]
    E -->|"queue"| H["Queue 워커 계약"]
    F --> I["GPU 서버 / sign_gemma_mock 또는 실제 서빙 백엔드"]
    H --> I
    B --> J["LLM 보정 레이어 / MJ Hub / Ollama"]
    J --> K["자연어 출력 (한국어 문장)"]
```

## 문장 보정과 음성 출력

기본 공급자는 Ollama입니다. `SIGN_TRANSLATION_PROVIDER=mj`로 전환하면 MJ Hub의 내장 Qwen3 또는 등록한 서버 별칭을 사용할 수 있습니다. `POST /api/v2/translate`는 키워드, locale, sign_language를 받으며 공급자가 실패하면 원문을 유지합니다. 읽어주기는 사용자가 편집한 텍스트를 사용합니다.

## 현재 구현된 백엔드 기능

- `/ws/sign` WebSocket을 통한 protobuf landmark 수신
- 세션 단위 프레임 버퍼링과 window aggregation
- idle timeout 기반 자동 flush
- 세션별 in-flight 보호가 있는 비동기 추론 디스패치
- `http`, `grpc`, `queue` provider 라우팅
- `GpuInferenceRequest`, `GpuInferenceResponse` 기반 HTTP 서빙 계약
- `InferenceContext` 기반 `locale`, `sign_language`, `model_profile` 표준화
- `QueueInferenceTask`, `QueueInferenceResult`, `QueueInferenceTransport`, `QueueWorkerBackend`, broker 스타일 transport skeleton 기반 queue 워커 계약
- 운영용 endpoint
  - `GET /internal/healthz`
  - `GET /internal/readyz`
  - `GET /internal/metrics`
- T2S/STS 1차 계약
  - `POST /api/v2/sign/synthesize`
  - `POST /api/v2/speech/sign`
  - mock `SignPlan + landmark motion` 및 Flutter/Web playback stub
  - `SpeechToTextAdapter`, `SignPlanner`, `SignMotionGenerator`, `SignSynthesisProvider` SPI

## Provider 구조

`sign.gpu.provider` 설정으로 추론 transport를 선택합니다.

- `http`: `HttpInferenceGateway`를 통한 활성 구현
- `grpc`: `GrpcInferenceGateway` 확장 스텁
- `queue`: `QueueInferenceGateway` 기반 queue 워커 계약

현재 queue provider 안에는 2차 transport 분기 구조가 있습니다.

- `in-memory`: 즉시 실행 가능한 로컬 transport
- `kafka`: broker 스타일 skeleton
- `rabbitmq`: broker 스타일 skeleton

현재는 in-memory transport와 HTTP 기반 워커 백엔드로 계약과 흐름을 검증할 수 있고, 이후 Kafka나 RabbitMQ 클라이언트를 해당 transport 클래스에 채우는 방식으로 확장할 수 있습니다.

## 디렉터리 구조

- `sign/embedded/`: 앱에 포함되는 SignInputKit SDK
- `sign/backend/`: 원격 수어 인식 백엔드
- `sign/common/`: 두 기능의 공통 protobuf 및 평가 계약
- `sample/embedded/`: 내장형 SDK 샘플
- `sample/backend/`: 백엔드 모델·웹·Docker 샘플
- `docs/embedded/`: 내장형 기능 문서
- `docs/backend/`: 백엔드 기능 문서

## 주요 설정

주요 백엔드 설정은 `sign/backend/bridge/src/main/resources/application.yml` 에 있습니다.

- `sign.gpu.provider`
- `sign.gpu.base-url`
- `sign.gpu.infer-path`
- `sign.gpu.health-path`
- `sign.gpu.grpc-target`
- `sign.gpu.queue-topic`
- `sign.gpu.queue-transport`
- `sign.gpu.queue-request-topic`
- `sign.gpu.queue-result-topic`
- `sign.gpu.queue-consumer-group`
- `sign.gpu.queue-exchange`
- `sign.gpu.queue-routing-key`
- `sign.gpu.queue-timeout-ms`
- `sign.window.min-frames`
- `sign.window.idle-timeout-ms`
- `sign.async.core-pool-size`

## 로컬 실행

1. mock GPU 서버 실행

```bash
./scripts/setup_mock_venv.sh
cd sample/backend/model_server
.venv/bin/python main.py
```

2. Spring 브릿지 실행

```bash
cd sign/backend/bridge
./gradlew bootRun
```

3. Flutter 패키지 검증

```bash
dart analyze sign/embedded
```

4. 플랫폼 샘플 앱 실행

```bash
cd sample/embedded/flutter_app
flutter run
```

샘플 앱은 Android, iOS, iPad, Web, Windows, macOS/OSX, Linux profile을 제공하며, 실제 카메라 extractor 없이도 bridge와 protobuf streaming 흐름을 확인할 수 있는 `DemoLandmarkFrameSource`를 사용합니다.

## 플랫폼별 샘플

| Platform | Sample profile | 실행 명령 |
| --- | --- | --- |
| Android | `sample/embedded/flutter_app/lib/samples/android_sample.dart` | `flutter run -d android` |
| iOS | `sample/embedded/flutter_app/lib/samples/ios_sample.dart` | `flutter run -d ios` |
| iPad | `sample/embedded/flutter_app/lib/samples/ipad_sample.dart` | `flutter run -d <ipad-device-id>` |
| Web | `sample/embedded/flutter_app/lib/samples/web_sample.dart` | `flutter run -d chrome` |
| Windows | `sample/embedded/flutter_app/lib/samples/windows_sample.dart` | `flutter run -d windows` |
| macOS/OSX | `sample/embedded/flutter_app/lib/samples/macos_sample.dart` | `flutter run -d macos` |
| Linux | `sample/embedded/flutter_app/lib/samples/linux_sample.dart` | `flutter run -d linux` |

## 언어 및 수어 모델 라우팅

Flutter client는 기본적으로 현재 platform locale을 기준으로 WebSocket URL에 `locale`, `sign_language`, `model_profile`, `protocol_version`을 붙입니다. 플랫폼마다 active keyboard layout을 읽는 API가 다르기 때문에, 실제 키보드 언어를 앱에서 알 수 있는 경우 `SignLanguageContext`로 명시 override하면 됩니다.

영어 locale은 BE에서 `asl`과 `sign-gemma` model profile로 정규화됩니다. BE 내부 SPI는 언어와 무관하게 `InferenceContext`를 함께 받는 동일한 형태이며, model backend에는 [`MODEL_PROTOCOL.md`](./docs/backend/MODEL_PROTOCOL.md)에 정의된 표준 JSON envelope가 전달됩니다.

Spring Boot는 `GET /api/v2/model-profiles`로 지원하는 locale/sign-language/model route를 공개합니다. Flutter 샘플의 `Model profile` selector는 이 endpoint를 읽어 WebSocket, T2S, STS 요청에 같은 profile을 적용하고, bridge가 꺼져 있으면 bundled demo profile로 fallback합니다.

명시적으로 요청한 `sign_language` 또는 `model_profile`이 registry에 없거나 서로 맞지 않으면 SignBridge는 unsupported profile로 거절합니다. REST synthesis API는 HTTP 400을 반환하고, WebSocket은 `unsupported-profile` event를 보낸 뒤 연결을 닫습니다.

API/SPI 경계는 [`API_SPI_REFERENCE.md`](./docs/backend/API_SPI_REFERENCE.md)에 정리되어 있고, 신규 언어 모델 추가 절차와 Sign Gemma 호환 model spec은 [`LANGUAGE_MODEL_GUIDE.md`](./docs/backend/LANGUAGE_MODEL_GUIDE.md)를 기준으로 관리합니다.

SignGemma 공개 정보와 landmark 지원 범위는 [`SIGN_GEMMA_RESEARCH_KO.md`](./docs/embedded/SIGN_GEMMA_RESEARCH_KO.md)와 [`SIGN_GEMMA_RESEARCH.md`](./docs/embedded/SIGN_GEMMA_RESEARCH.md)에 별도로 정리했습니다.

## 로컬 브로커 실행 환경

### Kafka

Kafka 실행:

```bash
docker compose -f sample/backend/docker-compose.kafka.yml up -d
```

Kafka 프로필로 브릿지 실행:

```bash
cd sign/backend/bridge
./gradlew bootRun --args='--spring.profiles.active=kafka'
```

이 프로필은 다음을 활성화합니다.

- `sign.gpu.provider=queue`
- `sign.gpu.queue-transport=kafka`
- `sign.gpu.queue-broker-mode=spring`

### RabbitMQ

RabbitMQ 실행:

```bash
docker compose -f sample/backend/docker-compose.rabbitmq.yml up -d
```

RabbitMQ 프로필로 브릿지 실행:

```bash
cd sign/backend/bridge
./gradlew bootRun --args='--spring.profiles.active=rabbitmq'
```

이 프로필은 다음을 활성화합니다.

- `sign.gpu.provider=queue`
- `sign.gpu.queue-transport=rabbitmq`
- `sign.gpu.queue-broker-mode=spring`

### 종료

```bash
docker compose -f sample/backend/docker-compose.kafka.yml down
docker compose -f sample/backend/docker-compose.rabbitmq.yml down
```

## 통합 로컬 스택

브로커, mock GPU, Spring 브릿지를 한 번에 올리려면 아래 compose 파일을 사용하면 됩니다.

```bash
docker compose -f sample/backend/docker-compose.stack.http.yml up -d --build
docker compose -f sample/backend/docker-compose.stack.kafka.yml up -d --build
docker compose -f sample/backend/docker-compose.stack.rabbitmq.yml up -d --build
```

통합 스택의 브릿지 컨테이너는 Docker 내부 네트워크 기준으로 Kafka는 `kafka:9092`, RabbitMQ는 `rabbitmq:5672` 를 바라보도록 오버라이드되어 있고, mock GPU는 `http://mock-gpu:8000` 으로 연결됩니다.

HTTP provider 통합 스택은 아래 스크립트로 build, readiness, profile discovery,
T2S, WebSocket protobuf streaming까지 한 번에 확인할 수 있습니다.

```bash
./scripts/verify_docker_http_stack.sh
```

Mock GPU 이미지는 [`sample/backend/model_server/Dockerfile`](./sample/backend/model_server/Dockerfile)에서 빌드되며, 생성된 Python protobuf schema와 맞는 runtime은 [`requirements.txt`](./sample/backend/model_server/requirements.txt)로 고정합니다. Docker 없이 로컬에서 실행할 때는 [`scripts/setup_mock_venv.sh`](./scripts/setup_mock_venv.sh)를 사용해 mock server runtime을 `sample/backend/model_server/.venv`에 격리합니다.

Flutter 샘플 앱의 `Bridge diagnostics` 패널은 현재 WebSocket URL에서 계산한
HTTP base 기준으로 `/internal/healthz`, `/internal/readyz`,
`/api/v2/model-profiles`, `/swagger-ui.html`, `/v3/api-docs`를 바로 확인할 수
있게 합니다. Bridge가 꺼져 있어도 fallback profile은 유지하고, 실패 원인은
패널에 표시합니다.
샘플의 `SignBridge Stream` 위젯은 자동 WebSocket 재연결을 켜 두었고, 연결
실패 시 지수 backoff로 재시도합니다.

## Protobuf 재생성

공용 schema를 수정한 뒤에는 Python mock, Flutter SDK, Spring proto source를 같은
계약으로 맞춥니다.

```bash
./scripts/regenerate_protobuf.sh
```

이 스크립트는 `protoc`와 `protoc-gen-dart`를 사용합니다. Spring Java protobuf
출력은 Gradle build에서 생성되며, 필요하면 `RUN_GRADLE=1 ./scripts/regenerate_protobuf.sh`
로 함께 생성할 수 있습니다.

Python mock schema만 다시 만들 때는 Dart 플러그인 없이 아래 스크립트를 사용합니다.

```bash
./scripts/regenerate_mock_protobuf.sh
```

## Queue 실제 통합 검증

이제 저장소에는 serializer/converter 설정과 worker 소비-결과 생산 흐름을 실제 로컬 브로커 위에서 검증하는 스크립트가 포함되어 있습니다.

Kafka 검증:

```bash
./scripts/verify_kafka_stack.sh
```

RabbitMQ 검증:

```bash
./scripts/verify_rabbitmq_stack.sh
```

English/ASL `sign-gemma` profile 검증:

```bash
./scripts/verify_english_asl_profile.sh
```

이 스크립트가 수행하는 일:

- 통합 Docker 스택 기동
- `/internal/healthz`, `/internal/readyz` 대기
- `/ws/sign` 으로 protobuf binary WebSocket payload 전송
- queue 기반 worker 흐름을 거쳐 최종 inference 응답이 돌아오는지 확인
- metrics 에서 완료된 inference 수가 증가했는지 확인

검증 후 스택을 유지하려면 `KEEP_STACK=1` 로 실행하면 됩니다.

## DLQ 및 재시도 샘플

브로커별 retry / dead-letter 정책 샘플은 아래 파일에 정리되어 있습니다.

- `sign/backend/bridge/src/main/resources/application-kafka-dlq.properties`
- `sign/backend/bridge/src/main/resources/application-rabbitmq-dlq.properties`

샘플에 포함된 내용:

- retry topic 또는 queue 네이밍
- DLQ 네이밍
- 최대 재시도 횟수와 backoff 값
- 브로커 재시도 정책과 함께 자주 쓰는 listener 기본값

이 값들은 운영 확정값이 아니라, 환경별 튜닝을 위한 기준 샘플입니다.

## 검증

백엔드 검증:

```bash
cd sign/backend/bridge
./gradlew test
```

CI 검증은 [ci.yml](./.github/workflows/ci.yml)에 정의되어 있습니다. Spring Boot test,
Flutter package analyze, Flutter example test, Python mock import smoke,
eval fixture smoke를 실행합니다.

## LLM 기능 및 Swagger 검증

### 번역 API 테스트
```bash
curl -X POST http://localhost:8080/api/v2/translate \
     -H "Content-Type: application/json" \
     -d '{"keywords": ["나", "밥", "먹다"]}'
```

### Swagger UI (API 문서)
- **Swagger UI**: `http://localhost:8080/swagger-ui.html`
- **OpenAPI Docs**: `http://localhost:8080/v3/api-docs`

OpenAPI 계약에는 model profile discovery, T2S/STS synthesis, readiness,
health, metrics의 예제 request/response가 포함되어 있습니다.
Prometheus text metrics는 `http://localhost:8080/internal/metrics.prometheus`에서
확인할 수 있습니다.

Docker 없이 Spring Boot와 mock model server만 검증하려면 아래 smoke script를
사용합니다.

```bash
./scripts/setup_mock_venv.sh
./scripts/verify_spring_openapi_smoke.sh
```

이 smoke script는 `sample/backend/model_server/.venv`가 있으면 자동으로 사용하고, 선택된
Python protobuf runtime이 생성된 mock schema보다 낮으면 즉시 중단하며 의존성
준비 방법을 안내합니다.

실제 문장 보정 테스트에는 설정한 공급자와 모델이 필요합니다.

실제 로컬 브로커까지 포함한 end-to-end 검증은 위 queue 검증 스크립트를 사용하면 됩니다.

## 현재 상태 요약

이 저장소는 더 이상 로컬 FFI 전용 파이프라인으로 보기 어렵습니다. 현재 구현의 중심은 클라우드 브릿지 아키텍처이며, 구조화된 inference provider, 비동기 버퍼링, 운영 가시성, queue-ready 워커 계약까지 포함하는 방향으로 정리되어 있습니다.
