# ウェブとアプリのサンプル実行

[한국어](../ko/SAMPLES.md) · [English](../en/SAMPLES.md) · **日本語** · [简体中文](../zh/SAMPLES.md) · [Français](../fr/SAMPLES.md) · [Deutsch](../de/SAMPLES.md) · [Español](../es/SAMPLES.md)

[ユーザー・開発者ガイド](README.md) · [SignBridge](../../../README_ja.md)

[基本の考え方](CORE_IDEA.md) · [システム構成](PROJECT_ARCHITECTURE.md) · [用語集](GLOSSARY.md)

[手話認識モデルの提供 · KSL / ASL](../../../sample/backend/model_server/sign_video/README.md) · [FastAPI](../../../sample/backend/model_server/sign_video/api.py)

各ブロックは、リポジトリのルートで別々のターミナルを開いて実行します。

## 手話動画サーバー

どちらのサンプルも表示言語は7種類です。表示を切り替えても、選択した手話や音声・サーバーの設定は変わりません。

動画サーバー、ウェブ入力欄、スタジオでは、URL の `lang`、保存した表示言語、ブラウザーの優先言語の順に、最初に対応する言語を使います。該当する言語がなければ英語で表示します。

`?lang=ja` · 한국어 · English · 日本語 · 简体中文 · Français · Deutsch · Español

```sh
cd sample/backend/model_server
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements-video.txt
SIGN_VIDEO_PROVIDER=preview python -m uvicorn main:app --host 127.0.0.1 --port 8765 --no-access-log
```

[サーバーの起動後に動画サンプルを開く](http://127.0.0.1:8765/?lang=ja)

プレビューモードでは動画の確認のみを行います。認識には韓国手話（KSL）またはアメリカ手話（ASL）に対応するモデルを接続してください。

## React · Capacitor

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

[ウェブ入力欄](http://localhost:5173/input.html?lang=ja) · [スタジオ](http://localhost:5173/?lang=ja) · [Vite](../../../sample/backend/web_app/README.md)

定型文・手話・音声の入力、コピーと読み上げを試せます。音声入力や読み上げの対応言語はブラウザーと端末によって異なります。

[InputComposer.tsx](../../../sample/backend/web_app/src/InputComposer.tsx) · `npm run build:input` → `dist/LinguaSign.html`

テストはNode 24で行います。実機ではビルド前に `VITE_SIGN_BRIDGE_HOST` に接続可能なホストとポートを設定します。WSSと許可オリジンを設定し、コピー後にAndroidかiOSのプロジェクトを開きます。

```sh
cd sample/backend/web_app
npm ci
node --test tests/*.mjs
npm run build && npx cap copy
```

## Flutter · PlatformSampleGallery

```sh
cd sample/embedded/flutter_app
flutter pub get
flutter run -d chrome
```

既定の `DemoLandmarkFrameSource` はサンプル座標を送ります。`createSource` でカメラ抽出器を渡し、空配列を画像から抽出したフレームに置き換えます。左右反転とバッチ数も確認します。

```dart
final source = MediaPipeLandmarkFrameSource(
  config: const MediaPipeLandmarkExtractionConfig(
    includeHands: true,
    includePose: true,
    includeFaceContour: true,
    maxFramesPerBatch: 3,
  ),
  extractor: (image, camera, config) async {
    return const MediaPipeLandmarkExtraction(frames: <LandmarkFrame>[]);
  },
);

SlrInputWidget(
  landmarkFrameSource: source,
  disposeLandmarkFrameSource: true,
  onSignRecognized: (text) {},
)
```

## 旧ウェブシミュレーター

```sh
cd sample/backend/web
python3 -m http.server 8091
```

[localhost:8091](http://localhost:8091) · LandmarkVisualizer · SystemMetrics · TranslationFeed

座標、性能値、翻訳結果は模擬データです。

[端末内認識とサーバー認識の切り替え](DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [手話や音声でメッセージを書く](SIGN_INPUT_GUIDE.md) · [サーバーとアプリのデモ](SIGN_GEMMA_APP_DEMO.md)

---

**原文**
[sample/README.md](../../../sample/README.md) · [sample/embedded/flutter_app/README.md](../../../sample/embedded/flutter_app/README.md) · [sample/backend/web/README.md](../../../sample/backend/web/README.md) · [sample/backend/web/DETAILED_GUIDE.md](../../../sample/backend/web/DETAILED_GUIDE.md) · [sample/backend/web_app/README.md](../../../sample/backend/web_app/README.md)
