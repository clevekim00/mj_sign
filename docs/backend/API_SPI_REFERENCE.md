# SignBridge API / SPI Reference

[한국어](../i18n/ko/API_SPI_REFERENCE.md) · [English](../i18n/en/API_SPI_REFERENCE.md) · [日本語](../i18n/ja/API_SPI_REFERENCE.md) · [简体中文](../i18n/zh/API_SPI_REFERENCE.md) · [Français](../i18n/fr/API_SPI_REFERENCE.md) · [Deutsch](../i18n/de/API_SPI_REFERENCE.md) · [Español](../i18n/es/API_SPI_REFERENCE.md)

이 문서는 LinguaSign 제품을 구동하는 SignBridge 플랫폼에서 외부 client, Spring bridge, inference provider, queue worker, model backend가 만나는 API/SPI 경계를 정리합니다. 목표는 언어가 늘어나도 BE 내부 SPI와 BE-model protocol이 흔들리지 않도록 하는 것입니다.

## Project Architecture

The shared runtime architecture and SignGemma-compatible demo flow are documented in [PROJECT_ARCHITECTURE.md](PROJECT_ARCHITECTURE.md). The Spring Boot + cross-platform app demo guide is [SIGN_GEMMA_APP_DEMO.md](SIGN_GEMMA_APP_DEMO.md). Korean versions are available in [PROJECT_ARCHITECTURE_KO.md](PROJECT_ARCHITECTURE_KO.md) and [SIGN_GEMMA_APP_DEMO_KO.md](SIGN_GEMMA_APP_DEMO_KO.md).

## 용어

- API: 외부 시스템이나 client가 호출하는 공개 계약입니다.
- SPI: 구현체를 교체하기 위해 내부에서 사용하는 확장 계약입니다.
- Model protocol: BE와 model backend 사이의 표준 request/response envelope입니다.
- Inference context: `locale`, `sign_language`, `model_profile`, `protocol_version`을 묶은 언어/모델 라우팅 context입니다.

## Public Client API

### Flutter Widget API

파일:

- `sign/embedded/lib/src/slr_input_widget.dart`
- `sign/embedded/lib/src/sign_gemma_client.dart`
- `sign/embedded/lib/src/landmark_frame_source.dart`

주요 사용 형태:

```dart
SlrInputWidget(
  bridgeUrl: 'ws://127.0.0.1:8080/ws/sign',
  languageContext: const SignLanguageContext(
    locale: 'en-US',
    signLanguage: 'asl',
    modelProfile: 'sign-gemma',
  ),
  landmarkFrameSource: myFrameSource,
  onSignRecognized: (text) {},
)
```

핵심 파라미터:

| 이름 | 역할 |
| --- | --- |
| `bridgeUrl` | Spring SignBridge WebSocket endpoint |
| `languageContext` | locale/sign language/model profile 힌트 |
| `landmarkFrameStream` | 외부에서 만든 landmark batch stream |
| `landmarkFrameSource` | start/stop/dispose lifecycle을 가진 landmark source |
| `onSignRecognized` | final result text callback |

### LandmarkFrameSource SPI

Flutter 앱은 실제 카메라/MediaPipe/ML Kit/온디바이스 모델을 이 SPI 뒤에 숨길 수 있습니다.

```dart
abstract interface class LandmarkFrameSource {
  Stream<List<LandmarkFrame>> get frames;
  Future<void> start();
  Future<void> stop();
  Future<void> dispose();
}
```

운영 구현체 요구사항:

- frame batch는 `sign/common/schema/landmark.proto`의 `LandmarkFrame`을 따라야 합니다.
- timestamp는 ms 단위로 채웁니다.
- 손 landmark는 가능한 한 좌/우를 분리합니다.
- 과도한 FPS는 BE queue와 GPU latency를 악화시키므로 8-12 FPS부터 튜닝합니다.

## WebSocket API

Endpoint:

```text
GET /ws/sign
```

Query parameters:

| 이름 | 예시 | 필수 | 설명 |
| --- | --- | --- | --- |
| `locale` | `en-US` | 아니오 | BCP-47 style locale hint |
| `sign_language` | `asl` | 아니오 | 정규화된 수어 코드 |
| `model_profile` | `sign-gemma` | 아니오 | 사용할 model profile |
| `protocol_version` | `signbridge-model-v1` | 아니오 | BE-model protocol version. Legacy `mj-sign-model-v1`은 SignBridge boundary에서 canonicalize됩니다. |

Client to BE payload:

- Binary protobuf
- Message: `mj.sign.ClientStreamChunk`
- Schema: `sign/common/schema/landmark.proto`

BE to client event:

```json
{
  "session_id": "sample-en",
  "event_type": "result",
  "result_text": "Nice to meet you.",
  "text": "Nice to meet you.",
  "is_final": true,
  "engine_mode": "real",
  "confidence": 0.94
}
```

Event types:

| `event_type` | 의미 |
| --- | --- |
| `ack` | v2 청크 수신 확인과 처리량 정보 |
| `status` | buffering, processing, idle flush, busy 등 진행 상태 |
| `result` | 인식 결과. 사용자 입력 후보는 현재 세션의 실제 최종 결과만 사용 |
| `error` | payload parse, inference, provider 오류 |

## REST API

### Model Profile Discovery API

Endpoint:

```text
GET /api/v2/model-profiles
```

Spring Boot exposes the server-side `sign.language` registry so Web, iOS,
iPadOS, Android, Windows, macOS/OSX, and Linux clients can present the same
profile choices before streaming landmarks.

Swagger UI at `/swagger-ui.html` and OpenAPI JSON at `/v3/api-docs` include
example payloads for this endpoint, T2S/STS synthesis, readiness, health, and
metrics.

Response:

```json
{
  "default_profile": {
    "locale": "ko-KR",
    "sign_language": "ksl",
    "model_profile": "sign-gemma-ko",
    "protocol_version": "signbridge-model-v1",
    "is_default": true
  },
  "profiles": [
    {
      "locale": "en-US",
      "sign_language": "asl",
      "model_profile": "sign-gemma",
      "protocol_version": "signbridge-model-v1",
      "is_default": false
    }
  ]
}
```

Flutter uses `SignModelProfileHttpClient` and `SignModelProfileCatalog` to load
this registry. The selected `SignModelProfile` becomes the source for
`SignLanguageContext`, Text-to-Sign, and Speech-to-Sign calls.

명시적으로 전달한 `sign_language` 또는 `model_profile`이 registry에 없거나,
두 값이 서로 다른 route에 속하면 요청은 unsupported profile로 거절됩니다.
REST synthesis API는 HTTP 400을 반환하고, WebSocket은 `unsupported-profile`
error event를 보낸 뒤 bad-data close status로 연결을 닫습니다.

### LLM Translation API

Endpoint:

```text
POST /api/v2/translate
```

목적:

- 수어 인식 모델이 반환한 키워드 배열을 자연어 문장으로 보정합니다.
- `{"keywords":["I","eat","rice"],"locale":"en-US","sign_language":"asl"}`를 보내면 `translatedText`로 응답합니다. 언어 필드를 생략하면 기본 한국어 설정을 따릅니다.
- 빈 단어, 128개 초과 또는 공백으로 이은 길이가 4096자를 넘으면 HTTP 400을 반환합니다.
- 기본 Ollama와 MJ Local LLM Hub 중 하나를 선택합니다. [설정과 로컬 모델 준비](../SIGN_INPUT_GUIDE.md)를 참고하세요. 보정 실패 시 키워드를 공백으로 이은 원문을 반환합니다.

주의:

- 자동 보정은 `engine_mode=real`이고 최종 결과이며 신뢰도 기준을 만족하는 일반 텍스트에 적용합니다. 기본 기준은 0.6입니다.
- 언어별 prompt는 `InferenceContext`의 `locale`, `sign_language`를 기준으로 선택됩니다.

### Text/Speech-to-Sign Synthesis API

설계 문서:

- [SIGN_SYNTHESIS_DESIGN_KO.md](./SIGN_SYNTHESIS_DESIGN_KO.md)
- [SIGN_SYNTHESIS_DESIGN.md](./SIGN_SYNTHESIS_DESIGN.md)

Endpoints:

| Method | Path | 목적 |
| --- | --- | --- |
| `POST` | `/api/v2/sign/synthesize` | text를 `SignPlan + landmark motion`으로 변환 |
| `POST` | `/api/v2/speech/sign` | speech transcript 또는 mock audio placeholder를 `SignPlan + landmark motion`으로 변환 |

Request envelope:

```json
{
  "session_id": "t2s-ko-demo",
  "source_type": "text",
  "text": "내일 병원에 가야 합니다.",
  "transcript": null,
  "audio_b64": null,
  "locale": "ko-KR",
  "sign_language": "ksl",
  "model_profile": "sign-gemma-ko",
  "output_format": "landmarks",
  "protocol_version": "signbridge-synthesis-v1"
}
```

Response envelope:

```json
{
  "session_id": "t2s-ko-demo",
  "event_type": "synthesis_result",
  "source_type": "text",
  "text": "내일 병원에 가야 합니다.",
  "locale": "ko-KR",
  "sign_language": "ksl",
  "model_profile": "sign-gemma-ko",
  "protocol_version": "signbridge-synthesis-v1",
  "sign_plan": {
    "glosses": ["내일", "병원", "가다"],
    "non_manual_markers": ["neutral"],
    "grammar_note": "Mock KSL-compatible gloss order. Replace with a language-specific planner before production."
  },
  "motion": {
    "format": "landmark-frames",
    "fps": 12,
    "frame_count": 24,
    "frames": []
  },
  "is_final": true,
  "confidence": 0.82,
  "error": null
}
```

현재 구현은 `SignSynthesisService` 뒤에 `SpeechToTextAdapter`, `SignPlanner`, `SignMotionGenerator`, `SignSynthesisProvider` SPI를 분리해 둔 상태입니다. 기본값은 mock 구현이며, `application-synthesis-http.properties` profile로 ASR/T2S 외부 HTTP provider를 연결할 수 있습니다.

## Operations API

Endpoint:

| Method | Path | 목적 |
| --- | --- | --- |
| `GET` | `/internal/healthz` | process liveness |
| `GET` | `/internal/readyz` | selected provider/model readiness |
| `GET` | `/internal/metrics` | runtime counters and gauges |

운영 지표 예:

- active WebSocket sessions
- buffered sessions and frames
- in-flight inferences
- received messages
- payload parse errors
- accepted/rejected dispatches
- completed inferences
- idle flush count

## Backend SPI

### InferenceGateway

파일:

- `sign/backend/bridge/src/main/java/com/mj/sign/InferenceGateway.java`
- 구현체: `HttpInferenceGateway`, `GrpcInferenceGateway`, `QueueInferenceGateway`, `RoutingInferenceGateway`

표준 SPI:

```java
TranslationResult sendForInference(ClientStreamChunk chunk, InferenceContext context)
```

규칙:

- 모든 provider는 같은 `ClientStreamChunk`와 `InferenceContext`를 받습니다.
- 언어별 분기는 provider 구현체가 아니라 `InferenceContext`와 model profile에서 처리합니다.
- 기존 `sendForInference(ClientStreamChunk chunk)`는 backward-compatible default path입니다.

### InferenceContext

파일:

- `sign/backend/bridge/src/main/java/com/mj/sign/InferenceContext.java`
- `sign/backend/bridge/src/main/java/com/mj/sign/SignLanguageResolver.java`
- `sign/backend/bridge/src/main/java/com/mj/sign/SignLanguageProperties.java`

필드:

| 필드 | 예시 | 설명 |
| --- | --- | --- |
| `locale` | `en-US` | spoken/written output locale hint |
| `sign_language` | `asl` | normalized sign language code |
| `model_profile` | `sign-gemma` | model serving profile name |
| `protocol_version` | `signbridge-model-v1` | BE-model protocol version |

### GpuServingClient

파일:

- `sign/backend/bridge/src/main/java/com/mj/sign/GpuServingClient.java`
- 구현체: `HttpGpuServingClient`

역할:

- `GpuInferenceRequest`를 model backend로 전송합니다.
- `GpuInferenceResponse`를 provider가 `TranslationResult`로 변환할 수 있게 반환합니다.

### QueueInferenceTransport

파일:

- `sign/backend/bridge/src/main/java/com/mj/sign/QueueInferenceTransport.java`
- 구현체: `InMemoryQueueInferenceTransport`, `KafkaQueueInferenceTransport`, `RabbitMqQueueInferenceTransport`, `RoutingQueueInferenceTransport`

표준 SPI:

```java
QueueInferenceResult submitAndAwait(QueueInferenceTask task, Duration timeout)
```

규칙:

- transport는 `GpuInferenceRequest` envelope를 변경하지 않습니다.
- correlation은 `QueueInferenceTask.requestId` 기준으로 잡습니다.
- Kafka/RabbitMQ serializer/converter는 envelope field name을 유지해야 합니다.

### QueueWorkerBackend

파일:

- `sign/backend/bridge/src/main/java/com/mj/sign/QueueWorkerBackend.java`
- 구현체: `HttpQueueWorkerBackend`

역할:

- queue worker가 받은 `GpuInferenceRequest`를 실제 model backend로 전달합니다.
- worker consumer는 결과를 `GpuInferenceResponse`로 다시 publish합니다.

### SignSynthesisService

파일:

- `sign/backend/bridge/src/main/java/com/mj/sign/SignSynthesisService.java`
- `sign/backend/bridge/src/main/java/com/mj/sign/SignSynthesisController.java`
- `sign/backend/bridge/src/main/java/com/mj/sign/SpeechToTextAdapter.java`
- `sign/backend/bridge/src/main/java/com/mj/sign/SignPlanner.java`
- `sign/backend/bridge/src/main/java/com/mj/sign/SignMotionGenerator.java`
- `sign/backend/bridge/src/main/java/com/mj/sign/SignSynthesisProvider.java`
- `sign/backend/bridge/src/main/resources/application-synthesis-http.properties`

표준 진입점:

```java
SignSynthesisResult synthesize(SignSynthesisRequest request)
```

1차 구현 규칙:

- `protocol_version` 기본값은 `signbridge-synthesis-v1`입니다.
- `text` 또는 `transcript`가 필요합니다.
- `speech` source에서 `audio_b64`만 전달되면 `SpeechToTextAdapter`가 transcript를 생성합니다.
- response는 `SignPlan`과 `landmark-frames` motion을 항상 같은 shape으로 반환합니다.

Synthesis SPI:

| SPI | 기본 구현 | 실제 연동 포인트 |
| --- | --- | --- |
| `SpeechToTextAdapter` | `MockSpeechToTextAdapter` | `HttpSpeechToTextAdapter` |
| `SignPlanner` | `DefaultSignPlanner` | 언어별 KSL/ASL planner |
| `SignMotionGenerator` | `MockSignMotionGenerator` | skeleton/avatar generator |
| `SignSynthesisProvider` | `MockSignSynthesisProvider` | `HttpSignSynthesisProvider` |

HTTP provider 설정:

```properties
sign.synthesis.provider=http
sign.synthesis.asr-provider=http
sign.synthesis.base-url=http://localhost:8010
sign.synthesis.asr-base-url=http://localhost:8011
sign.synthesis.synthesize-path=/api/v2/sign/synthesize
sign.synthesis.asr-path=/api/v2/speech/transcribe
```

## BE to Model API

표준 request/response는 [MODEL_PROTOCOL.md](./MODEL_PROTOCOL.md)를 따릅니다.

현재 HTTP endpoint 기본값:

```text
POST /api/v2/recognize
```

HTTP, Kafka, RabbitMQ, future gRPC 모두 같은 logical envelope를 유지해야 합니다.

## Extension Rules

- 새 provider를 추가할 때는 `InferenceGateway`를 구현하고 `InferenceProvider`에 enum 값을 추가합니다.
- 새 queue transport를 추가할 때는 `QueueInferenceTransport`를 구현하고 `QueueTransportKind`에 enum 값을 추가합니다.
- 새 언어 모델을 추가할 때는 provider/SPI를 수정하지 말고 `sign.language.*` mapping과 model backend profile을 추가합니다.
- model request field 이름은 transport별로 바꾸지 않습니다.
- breaking change가 필요하면 `protocol_version`을 올리고 compatibility adapter를 둡니다.
