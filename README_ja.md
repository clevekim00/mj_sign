# SignBridge

[한국어](README_ko.md) · [English](README_en.md) · **日本語** · [简体中文](README_zh.md) · [Français](README_fr.md) · [Deutsch](README_de.md) · [Español](README_es.md)

**[ユーザー・開発者ガイド](docs/i18n/ja/README.md)**

SignBridgeは手話認識モデルをAPIで提供します。ウェブやアプリから手話の映像または動作の座標を送り、利用者が確認できるテキスト候補を受け取ります。

[手話認識モデルの提供](sample/backend/model_server/sign_video/README.md) · [FastAPI](sample/backend/model_server/main.py)

**音声で操作できることが増えるほど、ろう者をはじめ、手話を使う人も自分の言語で同じことができてこそ公平だと考えます。** 声ならひと言でタイマーを設定できるのに、手話を使うときにはいくつもメニューを開く必要があるとしたら、同じ機能でも手間が違います。その差を少しでも縮めたくてSignBridgeを始めました。

[基本の考え方](docs/i18n/ja/CORE_IDEA.md) · [システム構成](docs/i18n/ja/PROJECT_ARCHITECTURE.md) · [サンプル](docs/i18n/ja/SAMPLES.md) · [用語集](docs/i18n/ja/GLOSSARY.md)

LinguaSignでは、メッセージ欄の横に手話入力と音声入力のボタンが並びます。候補を確認して文章を編集し、必要なときに読み上げられます。

ウェブ版の個人用単語帳は、自分で登録した韓国手話の単語と手の動きを照合します。サーバーの7言語の経路は初期設定で模擬応答を返します。連続した手話を通訳する学習済みモデルは同梱していません。

どちらのサンプルも表示言語は7種類です。表示を切り替えても、選択した手話や音声・サーバーの設定は変わりません。 音声入力や読み上げの対応言語はブラウザーと端末によって異なります。

[入力ガイド](docs/i18n/ja/SIGN_INPUT_GUIDE.md)

## クイックスタート

各ブロックは、リポジトリのルートで別々のターミナルを開いて実行します。

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

ターミナルのローカルURLを開き、カメラを許可して個人単語帳に一語登録します。この練習はモデルサーバーなしで試せます。

## プロジェクト概要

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

[sample/backend/web_app/src/App.tsx](sample/backend/web_app/src/App.tsx)

[sign/embedded/lib/src/sign_recognition_engine.dart](sign/embedded/lib/src/sign_recognition_engine.dart)

[sign/common/schema/landmark.proto](sign/common/schema/landmark.proto)

[sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java](sign/backend/bridge/src/main/java/com/mj/sign/SignWebSocketHandler.java)

[sign/backend/bridge/src/main/java/com/mj/sign/AsyncInferenceService.java](sign/backend/bridge/src/main/java/com/mj/sign/AsyncInferenceService.java)

[sample/backend/model_server/main.py](sample/backend/model_server/main.py)

[sign/backend/bridge/src/main/resources/application.yml](sign/backend/bridge/src/main/resources/application.yml)

[ストリーミングとエラー対処](docs/i18n/ja/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md) · [端末内認識とサーバー認識の切り替え](docs/i18n/ja/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [テキスト・音声から手話動作を生成](docs/i18n/ja/SIGN_SYNTHESIS_DESIGN.md) · [運用と検証](docs/i18n/ja/OPERATIONS.md)

## 起動と検証

各ブロックは、リポジトリのルートで別々のターミナルを開いて実行します。

## 1. FastAPI · 8000

```sh
./scripts/setup_mock_venv.sh
cd sample/backend/model_server
.venv/bin/python main.py
```

## 2. SignBridge · 8080 · JDK 21

```sh
cd sign/backend/bridge
./gradlew bootRun
```

## 3. Flutter

```sh
cd sample/embedded/flutter_app
flutter pub get
flutter run -d chrome
```

ほかの端末では `flutter devices` のIDでchromeを置き換えます。プラットフォームとModel profileを選んで手話入力を開始します。デモ座標はプレビュー専用です。

| 対象 | WebSocket |
| --- | --- |
| Android Emulator | ws://10.0.2.2:8080/ws/sign |
| iOS Simulator · Web · macOS · Linux · Windows | ws://127.0.0.1:8080/ws/sign |
| Android · iPhone · iPad | `wss://<host>/ws/sign` |

## 接続確認とトラブル対処

```sh
curl -fsS http://127.0.0.1:8000/ready
curl -fsS http://127.0.0.1:8080/internal/readyz
curl -fsS http://127.0.0.1:8080/api/v2/model-profiles
```

最初のコマンドはサンプルの形式を検証し、次のコマンドは起動中の模擬サーバーで7経路の応答を確認します。どちらも成功時に `passed=7 failed=0` と表示されます。認識精度は実際の手話動画で別途評価してください。

[mock_profiles.json](docs/i18n/mock_profiles.json)

```sh
python3 scripts/run_eval_fixtures.py --fixtures docs/i18n/mock_profiles.json
sample/backend/model_server/.venv/bin/python scripts/run_eval_fixtures.py --fixtures docs/i18n/mock_profiles.json --model-url http://127.0.0.1:8000/api/v2/recognize
```

Protobufのバージョンエラー時はプロジェクトの仮想環境を再作成します。8000番が使用中なら次の設定で両サーバーを再起動します。実機では到達可能なホストを指定し、許可されたオリジンを確認します。

```sh
cd sample/backend/model_server
PORT=8001 .venv/bin/python main.py
```

```sh
cd sign/backend/bridge
./gradlew bootRun --args='--spring.profiles.active=signgemma-demo --sign.gpu.base-url=http://127.0.0.1:8001'
```

[モデルサーバー通信仕様](docs/i18n/ja/MODEL_PROTOCOL.md) · [入力欄の統合とAPI・SPI](docs/i18n/ja/API_SPI_REFERENCE.md) · [ウェブとアプリのサンプル実行](docs/i18n/ja/SAMPLES.md) · [運用と検証](docs/i18n/ja/OPERATIONS.md)

## 入力とサンプル

- [手話や音声でメッセージを書く](docs/i18n/ja/SIGN_INPUT_GUIDE.md)
- [ウェブとアプリのサンプル実行](docs/i18n/ja/SAMPLES.md)
- [端末内認識とサーバー認識の切り替え](docs/i18n/ja/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md)
- [サーバーとアプリのデモ](docs/i18n/ja/SIGN_GEMMA_APP_DEMO.md)

## 統合と通信仕様

- [システム構成](docs/i18n/ja/PROJECT_ARCHITECTURE.md)
- [入力欄の統合とAPI・SPI](docs/i18n/ja/API_SPI_REFERENCE.md)
- [ストリーミングとエラー対処](docs/i18n/ja/SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md)
- [モデルサーバー通信仕様](docs/i18n/ja/MODEL_PROTOCOL.md)

## 言語・モデル・運用

- [言語とモデルの追加](docs/i18n/ja/LANGUAGE_MODEL_GUIDE.md)
- [MJ Hubによる文章の補正](docs/i18n/ja/LLM.md)
- [テキスト・音声から手話動作を生成](docs/i18n/ja/SIGN_SYNTHESIS_DESIGN.md)
- [運用と検証](docs/i18n/ja/OPERATIONS.md)

## 評価と設計記録

- [実装レビューと改善の優先順位](docs/i18n/ja/REVIEW_AND_ENHANCEMENT_PLAN.md)
- [アクセシビリティ設計と評価](docs/i18n/ja/SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)
- [SignGemma 調査記録](docs/i18n/ja/SIGN_GEMMA_RESEARCH.md)
- [初期のGemma 2開発依頼](docs/i18n/ja/PROMPT_LLM_INTEGRATION.md)

## プロジェクト紹介と広報

- [LinguaSignの紹介](docs/i18n/ja/PROJECT_PROMOTION.md)
- [SNS投稿案](docs/i18n/ja/SOCIAL_POSTS.md)
