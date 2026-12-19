# Eingabefeld und API/SPI-Referenz

[한국어](../ko/API_SPI_REFERENCE.md) · [English](../en/API_SPI_REFERENCE.md) · [日本語](../ja/API_SPI_REFERENCE.md) · [简体中文](../zh/API_SPI_REFERENCE.md) · [Français](../fr/API_SPI_REFERENCE.md) · **Deutsch** · [Español](../es/API_SPI_REFERENCE.md)

[Handbuch für Anwender und Entwickler](README.md) · [SignBridge](../../../README_de.md)

## Vorhandenes Eingabefeld anbinden

Feld und Tasten verwenden denselben Text und dieselbe Auswahl. Fügen Sie die geprüfte Gebärde an der Auswahl ein. Die App bindet die Tasten pro Feld ein.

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

Flutter-Callbacks liefern den bestätigten Text oder bei Abbruch null. Fehlt der WebView die Spracherkennung, nutzen Sie das Tastaturdiktat.

[SignInputTools.tsx](../../../sample/backend/web_app/src/components/SignInputTools.tsx) · [sign_input_actions.dart](../../../sign/embedded/lib/src/sign_input_actions.dart) · [voice_input.dart](../../../sample/embedded/flutter_app/lib/samples/voice_input.dart)

## REST · WebSocket

| HTTP | Pfad | Zweck |
| --- | --- | --- |
| GET | /api/v2/model-profiles | Standardprofil und Katalog |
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

| SPI | Implementierung |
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

Erweitern Sie InferenceProvider für Anbieter oder QueueTransportKind für Transporte. Behalten Sie Feldnamen bei und ergänzen Sie Sprachen über Profile.

[Streaming und Fehlerbehebung](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [Protokoll des Modellservers](MODEL_PROTOCOL.md) · [Gebärden aus Text oder Sprache erzeugen](SIGN_SYNTHESIS_DESIGN.md) · [Textkorrektur mit MJ Hub](LLM.md) · [Betrieb und Prüfung](OPERATIONS.md)

---

**Originaldokumente**
[docs/backend/API_SPI_REFERENCE.md](../../../docs/backend/API_SPI_REFERENCE.md)
