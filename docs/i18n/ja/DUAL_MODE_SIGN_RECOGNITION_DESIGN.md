# 端末内認識とサーバー認識の切り替え

[한국어](../ko/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [English](../en/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · **日本語** · [简体中文](../zh/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [Français](../fr/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [Deutsch](../de/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [Español](../es/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md)

[ユーザー・開発者ガイド](README.md) · [SignBridge](../../../README_ja.md)

両モードとも `LandmarkFrame` を受け取り `TranslationResult` を返します。開始前に購読し、区間を閉じて最終結果を確認してから停止します。

```text
events.listen → start → recognize × N → endSegment → is_final → stop
```

## EmbeddedSignRecognitionEngine

アプリでモデルと実行関数を用意します。通信せずに先着順で処理し、既定の待ち件数は4です。デモ結果には模擬と表示します。

## BackendSignRecognitionEngine

サーバーにはWebSocketで接続します。切り替え時は前の購読とセッションを閉じ、`ValueKey(mode)` で再生成します。切断時に古い結果が入力されないか確認します。

```sh
cd sample/embedded/flutter_app
flutter pub get
flutter run -t lib/dual_mode_main.dart -d chrome
```

[sign_recognition_engine.dart](../../../sign/embedded/lib/src/sign_recognition_engine.dart) · [dual_mode_recognition_sample.dart](../../../sample/embedded/flutter_app/lib/samples/dual_mode_recognition_sample.dart)

[ウェブとアプリのサンプル実行](SAMPLES.md) · [サーバーとアプリのデモ](SIGN_GEMMA_APP_DEMO.md) · [ストリーミングとエラー対処](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md)

---

**原文**
[docs/DUAL_MODE_SIGN_RECOGNITION_DESIGN_KO.md](../../../docs/DUAL_MODE_SIGN_RECOGNITION_DESIGN_KO.md) · [sample/embedded/README.md](../../../sample/embedded/README.md) · [blueprint-dual-mode-sign-recognition.md](../../../blueprint-dual-mode-sign-recognition.md)
