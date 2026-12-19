# システム構成

[한국어](../ko/PROJECT_ARCHITECTURE.md) · [English](../en/PROJECT_ARCHITECTURE.md) · **日本語** · [简体中文](../zh/PROJECT_ARCHITECTURE.md) · [Français](../fr/PROJECT_ARCHITECTURE.md) · [Deutsch](../de/PROJECT_ARCHITECTURE.md) · [Español](../es/PROJECT_ARCHITECTURE.md)

[ユーザー・開発者ガイド](README.md) · [SignBridge](../../../README_ja.md)

ウェブ版はカメラやファイルから手の座標を抽出します。個人用単語帳ではブラウザ内で照合し、サーバーモードでは座標をまとめて送ります。Flutterではアプリが抽出器と実行方式を選択します。

```mermaid
flowchart TD
    A[React] --> B[MediaPipe]
    B --> C[DTW]
    B --> D[WebSocket]
    E[SignInputKit] --> D
    E --> F[EmbeddedSignRecognitionEngine]
    D --> G[SignBridge]
    G --> H[HTTP]
    G --> I[Kafka / RabbitMQ]
    I --> J[QueueWorkerBackend]
    J --> K[FastAPI]
    H --> K
    K --> L[TranslationResult]
    L --> M[MJ Hub / Ollama]
```

ブリッジはセッションと言語を検証してフレームを蓄積します。HTTPはモデルに直接接続し、キューワーカーはHTTP呼び出しの応答を要求IDで対応付けます。gRPCは拡張用です。任意のLLM補正には認識後の文章だけを渡します。

## ソースの場所

[sample/backend/web_app/src/App.tsx](../../../sample/backend/web_app/src/App.tsx)

[sign/embedded/lib/src/sign_recognition_engine.dart](../../../sign/embedded/lib/src/sign_recognition_engine.dart)

[sign/common/schema/landmark.proto](../../../sign/common/schema/landmark.proto)

[sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java](../../../sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java)

[sign/backend/bridge/src/main/java/com/mj/sign/AsyncInferenceService.java](../../../sign/backend/bridge/src/main/java/com/mj/sign/AsyncInferenceService.java)

[sample/backend/model_server/main.py](../../../sample/backend/model_server/main.py)

[sign/backend/bridge/src/main/resources/application.yml](../../../sign/backend/bridge/src/main/resources/application.yml)

[ストリーミングとエラー対処](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [端末内認識とサーバー認識の切り替え](DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [テキスト・音声から手話動作を生成](SIGN_SYNTHESIS_DESIGN.md) · [運用と検証](OPERATIONS.md)

---

**原文**
[docs/backend/PROJECT_ARCHITECTURE.md](../../../docs/backend/PROJECT_ARCHITECTURE.md) · [docs/backend/PROJECT_ARCHITECTURE_KO.md](../../../docs/backend/PROJECT_ARCHITECTURE_KO.md) · [sign/backend/README.md](../../../sign/backend/README.md) · [sign/common/README.md](../../../sign/common/README.md)
