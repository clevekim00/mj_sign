# Integración del campo y referencia de API y SPI

[한국어](../ko/API_SPI_REFERENCE.md) · [English](../en/API_SPI_REFERENCE.md) · [日本語](../ja/API_SPI_REFERENCE.md) · [简体中文](../zh/API_SPI_REFERENCE.md) · [Français](../fr/API_SPI_REFERENCE.md) · [Deutsch](../de/API_SPI_REFERENCE.md) · **Español**

[Guía de uso y desarrollo](README.md) · [SignBridge](../../../README_es.md)

## Conectar un campo existente

Comparte el valor y la selección del campo con los controles. Inserta la sugerencia tras revisarla. La aplicación debe integrar los controles en cada campo.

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

Las funciones de Flutter devuelven el texto confirmado o null si se cancela. Si la WebView no admite reconocimiento de voz, usa el dictado del teclado.

[SignInputTools.tsx](../../../sample/backend/web_app/src/components/SignInputTools.tsx) · [sign_input_actions.dart](../../../sign/embedded/lib/src/sign_input_actions.dart) · [voice_input.dart](../../../sample/embedded/flutter_app/lib/samples/voice_input.dart)

## REST · WebSocket

| HTTP | Ruta | Uso |
| --- | --- | --- |
| GET | /api/v2/model-profiles | Perfil inicial y catálogo |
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

| SPI | Implementación |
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

Amplía InferenceProvider para proveedores o QueueTransportKind para transportes. Conserva los nombres de campos y añade idiomas mediante perfiles.

[Transmisión y recuperación de errores](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [Protocolo del servidor de modelos](MODEL_PROTOCOL.md) · [Generar movimientos de signos a partir de texto o voz](SIGN_SYNTHESIS_DESIGN.md) · [Revisión del texto con MJ Hub](LLM.md) · [Operación y verificación](OPERATIONS.md)

---

**Documentos originales**
[docs/backend/API_SPI_REFERENCE.md](../../../docs/backend/API_SPI_REFERENCE.md)
