# 切换端侧和服务器识别

[한국어](../ko/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [English](../en/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [日本語](../ja/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · **简体中文** · [Français](../fr/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [Deutsch](../de/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [Español](../es/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md)

[用户与开发者指南](README.md) · [SignBridge](../../../README_zh.md)

两种模式都接收 `LandmarkFrame` 并返回 `TranslationResult`。启动前订阅事件，结束片段后等待最终结果再停止。

```text
events.listen → start → recognize × N → endSegment → is_final → stop
```

## EmbeddedSignRecognitionEngine

应用需提供模型和执行函数。请求离线按先进先出顺序处理，默认等待上限为 4。演示结果应标明为模拟。

## BackendSignRecognitionEngine

服务器模式使用 WebSocket。切换时关闭旧订阅和会话，以 `ValueKey(mode)` 重建组件。测试断线后旧结果不会写入输入框。

```sh
cd sample/embedded/flutter_app
flutter pub get
flutter run -t lib/dual_mode_main.dart -d chrome
```

[sign_recognition_engine.dart](../../../sign/embedded/lib/src/sign_recognition_engine.dart) · [dual_mode_recognition_sample.dart](../../../sample/embedded/flutter_app/lib/samples/dual_mode_recognition_sample.dart)

[运行网页和应用示例](SAMPLES.md) · [运行服务器和应用示例](SIGN_GEMMA_APP_DEMO.md) · [流式传输与错误恢复](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md)

---

**原始文档**
[docs/DUAL_MODE_SIGN_RECOGNITION_DESIGN_KO.md](../../../docs/DUAL_MODE_SIGN_RECOGNITION_DESIGN_KO.md) · [sample/embedded/README.md](../../../sample/embedded/README.md) · [blueprint-dual-mode-sign-recognition.md](../../../blueprint-dual-mode-sign-recognition.md)
