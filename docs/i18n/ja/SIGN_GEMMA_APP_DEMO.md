# サーバーとアプリのデモ

[한국어](../ko/SIGN_GEMMA_APP_DEMO.md) · [English](../en/SIGN_GEMMA_APP_DEMO.md) · **日本語** · [简体中文](../zh/SIGN_GEMMA_APP_DEMO.md) · [Français](../fr/SIGN_GEMMA_APP_DEMO.md) · [Deutsch](../de/SIGN_GEMMA_APP_DEMO.md) · [Español](../es/SIGN_GEMMA_APP_DEMO.md)

[ユーザー・開発者ガイド](README.md) · [SignBridge](../../../README_ja.md)

ウェブ版の個人用単語帳は、自分で登録した韓国手話の単語と手の動きを照合します。サーバーの7言語の経路は初期設定で模擬応答を返します。連続した手話を通訳する学習済みモデルは同梱していません。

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

[mock_profiles.json](../mock_profiles.json)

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

[モデルサーバー通信仕様](MODEL_PROTOCOL.md) · [入力欄の統合とAPI・SPI](API_SPI_REFERENCE.md) · [ウェブとアプリのサンプル実行](SAMPLES.md) · [運用と検証](OPERATIONS.md)

---

**原文**
[docs/backend/SIGN_GEMMA_APP_DEMO.md](../../../docs/backend/SIGN_GEMMA_APP_DEMO.md) · [docs/backend/SIGN_GEMMA_APP_DEMO_KO.md](../../../docs/backend/SIGN_GEMMA_APP_DEMO_KO.md) · [sample/backend/README.md](../../../sample/backend/README.md) · [sample/backend/model_server/README.md](../../../sample/backend/model_server/README.md)
