# ウェブとアプリのサンプル実行

[한국어](../ko/SAMPLES.md) · [English](../en/SAMPLES.md) · **日本語** · [简体中文](../zh/SAMPLES.md) · [Français](../fr/SAMPLES.md) · [Deutsch](../de/SAMPLES.md) · [Español](../es/SAMPLES.md)

[ユーザー・開発者ガイド](README.md) · [SignBridge](../../../README_ja.md)

各ブロックは、リポジトリのルートで別々のターミナルを開いて実行します。

## React · Capacitor

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

Viteの `/input.html` で定型文・手話・音声の入力、コピーと読み上げを試せます。言語選択は定型文、音声、サーバー認識に反映されます。画面は韓国語です。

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
