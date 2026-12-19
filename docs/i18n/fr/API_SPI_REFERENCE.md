# Intégration du champ et référence API/SPI

[한국어](../ko/API_SPI_REFERENCE.md) · [English](../en/API_SPI_REFERENCE.md) · [日本語](../ja/API_SPI_REFERENCE.md) · [简体中文](../zh/API_SPI_REFERENCE.md) · **Français** · [Deutsch](../de/API_SPI_REFERENCE.md) · [Español](../es/API_SPI_REFERENCE.md)

[Guide utilisateur et développeur](README.md) · [SignBridge](../../../README_fr.md)

## Relier un champ existant

Partagez la valeur et la sélection du champ avec les commandes. Insérez la suggestion après vérification. L’application intègre ces commandes à chaque champ concerné.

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

Les fonctions Flutter renvoient le texte confirmé ou null en cas d’annulation. Si la WebView ne reconnaît pas la voix, utilisez la dictée du clavier.

[SignInputTools.tsx](../../../sample/backend/web_app/src/components/SignInputTools.tsx) · [sign_input_actions.dart](../../../sign/embedded/lib/src/sign_input_actions.dart) · [voice_input.dart](../../../sample/embedded/flutter_app/lib/samples/voice_input.dart)

## REST · WebSocket

| HTTP | Chemin | Fonction |
| --- | --- | --- |
| GET | /api/v2/model-profiles | Profil par défaut et catalogue |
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

| SPI | Implémentation |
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

Étendez InferenceProvider pour un fournisseur ou QueueTransportKind pour un transport. Conservez les noms de champs. Ajoutez les langues par profil.

[Flux en temps réel et reprise sur erreur](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [Protocole du serveur de modèles](MODEL_PROTOCOL.md) · [Générer des gestes à partir de texte ou de parole](SIGN_SYNTHESIS_DESIGN.md) · [Reformulation avec MJ Hub](LLM.md) · [Exploitation et vérification](OPERATIONS.md)

---

**Documents sources**
[docs/backend/API_SPI_REFERENCE.md](../../../docs/backend/API_SPI_REFERENCE.md)
