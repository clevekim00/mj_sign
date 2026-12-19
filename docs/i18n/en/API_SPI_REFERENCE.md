# Input integration and API/SPI reference

[한국어](../ko/API_SPI_REFERENCE.md) · **English** · [日本語](../ja/API_SPI_REFERENCE.md) · [简体中文](../zh/API_SPI_REFERENCE.md) · [Français](../fr/API_SPI_REFERENCE.md) · [Deutsch](../de/API_SPI_REFERENCE.md) · [Español](../es/API_SPI_REFERENCE.md)

[User and developer guide](README.md) · [SignBridge](../../../README_en.md)

## Connect to an existing field

Share the field’s value and selection with the controls. Insert a reviewed sign suggestion at the selection. The host must attach the controls to each field.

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

Flutter callbacks return confirmed text or null on cancellation. If a WebView lacks speech recognition, use keyboard dictation.

[SignInputTools.tsx](../../../sample/backend/web_app/src/components/SignInputTools.tsx) · [sign_input_actions.dart](../../../sign/embedded/lib/src/sign_input_actions.dart) · [voice_input.dart](../../../sample/embedded/flutter_app/lib/samples/voice_input.dart)

## REST · WebSocket

| HTTP | Path | Purpose |
| --- | --- | --- |
| GET | /api/v2/model-profiles | Default and available profiles |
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

| SPI | Implementation |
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

Extend InferenceProvider for a new provider or QueueTransportKind for a transport. Keep request field names stable. Add languages through profiles.

[Streaming and error recovery](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [Model server protocol](MODEL_PROTOCOL.md) · [Generate signing motion from text or speech](SIGN_SYNTHESIS_DESIGN.md) · [Text refinement with MJ Hub](LLM.md) · [Operations and verification](OPERATIONS.md)

---

**Source documents**
[docs/backend/API_SPI_REFERENCE.md](../../../docs/backend/API_SPI_REFERENCE.md)
