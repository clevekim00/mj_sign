# 运行网页和应用示例

[한국어](../ko/SAMPLES.md) · [English](../en/SAMPLES.md) · [日本語](../ja/SAMPLES.md) · **简体中文** · [Français](../fr/SAMPLES.md) · [Deutsch](../de/SAMPLES.md) · [Español](../es/SAMPLES.md)

[用户与开发者指南](README.md) · [SignBridge](../../../README_zh.md)

每个命令块都从仓库根目录开始，在单独的终端中运行。

## React · Capacitor

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

打开 Vite 的 `/input.html`，试用常用语、手语和语音输入，然后复制或朗读消息。语言选项会切换常用语、语音及服务器识别配置。界面为韩语。

[InputComposer.tsx](../../../sample/backend/web_app/src/InputComposer.tsx) · `npm run build:input` → `dist/LinguaSign.html`

使用 Node 24 测试。真机运行前，将 `VITE_SIGN_BRIDGE_HOST` 设为可访问的主机和端口，配置 WSS 和允许的来源。构建并复制后打开 Android 或 iOS 项目。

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

默认 `DemoLandmarkFrameSource` 发送示例坐标。通过 `createSource` 接入相机提取器，将空数组换成从图像中提取的帧，并检查镜像和批次大小。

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

## 旧版网页模拟器

```sh
cd sample/backend/web
python3 -m http.server 8091
```

[localhost:8091](http://localhost:8091) · LandmarkVisualizer · SystemMetrics · TranslationFeed

此处的关键点、性能指标和翻译均为模拟数据。

[切换端侧和服务器识别](DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [用手语或语音输入消息](SIGN_INPUT_GUIDE.md) · [运行服务器和应用示例](SIGN_GEMMA_APP_DEMO.md)

---

**原始文档**
[sample/README.md](../../../sample/README.md) · [sample/embedded/flutter_app/README.md](../../../sample/embedded/flutter_app/README.md) · [sample/backend/web/README.md](../../../sample/backend/web/README.md) · [sample/backend/web/DETAILED_GUIDE.md](../../../sample/backend/web/DETAILED_GUIDE.md) · [sample/backend/web_app/README.md](../../../sample/backend/web_app/README.md)
