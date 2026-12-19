# 입력창 통합과 API·SPI

**한국어** · [English](../en/API_SPI_REFERENCE.md) · [日本語](../ja/API_SPI_REFERENCE.md) · [简体中文](../zh/API_SPI_REFERENCE.md) · [Français](../fr/API_SPI_REFERENCE.md) · [Deutsch](../de/API_SPI_REFERENCE.md) · [Español](../es/API_SPI_REFERENCE.md)

[사용자·개발자 안내서](README.md) · [SignBridge](../../../README_ko.md)

## 기존 입력창에 연결하기

입력창과 버튼이 같은 값과 커서를 사용해야 합니다. 수어 후보를 검토한 뒤 선택 영역에 넣습니다. 호스트가 직접 추가한 입력창에서 동작합니다.

### React · Capacitor

```tsx
<textarea ref={field} value={message} onChange={e => setMessage(e.target.value)} />
<SignInputTools key={locale} field={field} onChange={setMessage} locale={locale}
  active={capturing} onToggleSign={toggleCamera}
  suggestion={candidateText} onAccept={removeFirstCandidate} />
```

### Flutter · SignInputKit

```dart
Column(children: [
  TextField(controller: message),
  SignInputActions(
    controller: message,
    locale: 'ko-KR',
    onSign: showReviewedSign,
    onDictate: () => voice.dictate('ko-KR'),
    onSpeak: (text) => voice.speak(text, 'ko-KR'),
  ),
])
```

Flutter 콜백은 확인한 문자열을 반환하며 취소하면 null을 반환합니다. 웹뷰에 음성 인식이 없으면 기기 키보드 받아쓰기를 사용합니다.

[SignInputTools.tsx](../../../sample/backend/web_app/src/components/SignInputTools.tsx) · [sign_input_actions.dart](../../../sign/embedded/lib/src/sign_input_actions.dart) · [voice_input.dart](../../../sample/embedded/flutter_app/lib/samples/voice_input.dart)

## REST · WebSocket

| HTTP | 경로 | 용도 |
| --- | --- | --- |
| GET | /api/v2/model-profiles | 기본값과 프로필 목록 |
| GET | /ws/sign | WebSocket · protobuf → JSON |
| POST | /api/v2/translate | keywords → translatedText |
| POST | /api/v2/sign/synthesize | text → sign_plan + motion |
| POST | /api/v2/speech/sign | transcript / audio_b64 → sign_plan + motion |
| POST | /api/v2/recognize | FastAPI · protobuf_b64 → text |

## Flutter · LandmarkFrameSource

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

```dart
abstract interface class LandmarkFrameSource {
  Stream<List<LandmarkFrame>> get frames;
  Future<void> start();
  Future<void> stop();
  Future<void> dispose();
}
```

## SignBridge · SPI

| SPI | 구현체 |
| --- | --- |
| InferenceGateway | HttpInferenceGateway · RoutingInferenceGateway · QueueInferenceGateway · GrpcInferenceGateway |
| GpuServingClient | HttpGpuServingClient |
| QueueInferenceTransport | InMemoryQueueInferenceTransport · KafkaQueueInferenceTransport · RabbitMqQueueInferenceTransport |
| QueueWorkerBackend | HttpQueueWorkerBackend |
| AiTranslationProvider | GemmaService · MjLlmProvider |

```java
TranslationResult sendForInference(ClientStreamChunk chunk, InferenceContext context)
```

```java
QueueInferenceResult submitAndAwait(QueueInferenceTask task, Duration timeout)
```

```java
SignSynthesisResult synthesize(SignSynthesisRequest request)
```

공급자 추가 시 InferenceProvider를, 전송 방식 추가 시 QueueTransportKind를 확장합니다. 요청 필드명은 유지하고 언어만 추가할 때는 프로필을 변경합니다.

[실시간 전송과 오류 복구](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [모델 서버 통신 규약](MODEL_PROTOCOL.md) · [텍스트·음성에서 수어 동작으로](SIGN_SYNTHESIS_DESIGN.md) · [MJ Hub와 문장 보정](LLM.md) · [운영과 검증](OPERATIONS.md)

---

**관련 원문**
[docs/backend/API_SPI_REFERENCE.md](../../../docs/backend/API_SPI_REFERENCE.md)
