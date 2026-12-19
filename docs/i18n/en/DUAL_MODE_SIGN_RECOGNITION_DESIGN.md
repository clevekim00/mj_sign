# Switch between on-device and server recognition

[한국어](../ko/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · **English** · [日本語](../ja/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [简体中文](../zh/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [Français](../fr/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [Deutsch](../de/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [Español](../es/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md)

[User and developer guide](README.md) · [SignBridge](../../../README_en.md)

Both modes take `LandmarkFrame` data and return `TranslationResult`. Subscribe before starting. End the segment and wait for the final result before stopping.

```text
events.listen → start → recognize × N → endSegment → is_final → stop
```

## EmbeddedSignRecognitionEngine

Supply the model and delegate in your app. Requests run offline in FIFO order with a default pending limit of four. Label demonstration results as simulated.

## BackendSignRecognitionEngine

Server mode uses WebSocket. Close the old subscription and session, then recreate the widget with `ValueKey(mode)`. Disconnect during a test and check that stale results never enter the field.

```sh
cd sample/embedded/flutter_app
flutter pub get
flutter run -t lib/dual_mode_main.dart -d chrome
```

[sign_recognition_engine.dart](../../../sign/embedded/lib/src/sign_recognition_engine.dart) · [dual_mode_recognition_sample.dart](../../../sample/embedded/flutter_app/lib/samples/dual_mode_recognition_sample.dart)

[Run the web and app samples](SAMPLES.md) · [Run the server and app demo](SIGN_GEMMA_APP_DEMO.md) · [Streaming and error recovery](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md)

---

**Source documents**
[docs/DUAL_MODE_SIGN_RECOGNITION_DESIGN_KO.md](../../../docs/DUAL_MODE_SIGN_RECOGNITION_DESIGN_KO.md) · [sample/embedded/README.md](../../../sample/embedded/README.md) · [blueprint-dual-mode-sign-recognition.md](../../../blueprint-dual-mode-sign-recognition.md)
