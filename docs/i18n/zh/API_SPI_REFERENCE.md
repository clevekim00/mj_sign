# 输入框集成与 API、SPI

[한국어](../ko/API_SPI_REFERENCE.md) · [English](../en/API_SPI_REFERENCE.md) · [日本語](../ja/API_SPI_REFERENCE.md) · **简体中文** · [Français](../fr/API_SPI_REFERENCE.md) · [Deutsch](../de/API_SPI_REFERENCE.md) · [Español](../es/API_SPI_REFERENCE.md)

[用户与开发者指南](README.md) · [SignBridge](../../../README_zh.md)

## 连接已有输入框

按钮和输入框共用文本和选区。确认手语候选词后插入选区。宿主应用需要为目标输入框接入控件。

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

Flutter 回调返回确认的文本，取消时返回 null。若 WebView 不支持语音识别，可用键盘听写。

[SignInputTools.tsx](../../../sample/backend/web_app/src/components/SignInputTools.tsx) · [sign_input_actions.dart](../../../sign/embedded/lib/src/sign_input_actions.dart) · [voice_input.dart](../../../sample/embedded/flutter_app/lib/samples/voice_input.dart)

## REST · WebSocket

| HTTP | 路径 | 用途 |
| --- | --- | --- |
| GET | /api/v2/model-profiles | 默认和可选配置 |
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

| SPI | 实现 |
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

增加提供方时扩展 InferenceProvider，增加传输方式时扩展 QueueTransportKind。保持请求字段名不变，通过配置添加语言。

[流式传输与错误恢复](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [模型服务协议](MODEL_PROTOCOL.md) · [从文本或语音生成手语动作](SIGN_SYNTHESIS_DESIGN.md) · [使用 MJ Hub 润色文本](LLM.md) · [运维和验证](OPERATIONS.md)

---

**原始文档**
[docs/backend/API_SPI_REFERENCE.md](../../../docs/backend/API_SPI_REFERENCE.md)
