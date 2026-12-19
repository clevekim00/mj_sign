# 入力欄の統合とAPI・SPI

[한국어](../ko/API_SPI_REFERENCE.md) · [English](../en/API_SPI_REFERENCE.md) · **日本語** · [简体中文](../zh/API_SPI_REFERENCE.md) · [Français](../fr/API_SPI_REFERENCE.md) · [Deutsch](../de/API_SPI_REFERENCE.md) · [Español](../es/API_SPI_REFERENCE.md)

[ユーザー・開発者ガイド](README.md) · [SignBridge](../../../README_ja.md)

## 既存の入力欄に接続する

入力欄とボタンで値と選択範囲を共有します。確認した候補を選択位置に挿入します。対象の入力欄ごとにアプリ側で組み込みます。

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

Flutterのコールバックは確定した文字列を返し、キャンセル時はnullを返します。音声認識のないWebViewではキーボードの音声入力を使います。

[SignInputTools.tsx](../../../sample/backend/web_app/src/components/SignInputTools.tsx) · [sign_input_actions.dart](../../../sign/embedded/lib/src/sign_input_actions.dart) · [voice_input.dart](../../../sample/embedded/flutter_app/lib/samples/voice_input.dart)

## REST · WebSocket

| HTTP | パス | 用途 |
| --- | --- | --- |
| GET | /api/v2/model-profiles | 既定値とプロファイル一覧 |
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

| SPI | 実装 |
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

プロバイダー追加時はInferenceProvider、転送方式追加時はQueueTransportKindを拡張します。要求フィールド名は変えず、言語はプロファイルで追加します。

[ストリーミングとエラー対処](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [モデルサーバー通信仕様](MODEL_PROTOCOL.md) · [テキスト・音声から手話動作を生成](SIGN_SYNTHESIS_DESIGN.md) · [MJ Hubによる文章の補正](LLM.md) · [運用と検証](OPERATIONS.md)

---

**原文**
[docs/backend/API_SPI_REFERENCE.md](../../../docs/backend/API_SPI_REFERENCE.md)
