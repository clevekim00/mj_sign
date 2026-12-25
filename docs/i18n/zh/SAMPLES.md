# 运行网页和应用示例

[한국어](../ko/SAMPLES.md) · [English](../en/SAMPLES.md) · [日本語](../ja/SAMPLES.md) · **简体中文** · [Français](../fr/SAMPLES.md) · [Deutsch](../de/SAMPLES.md) · [Español](../es/SAMPLES.md)

[用户与开发者指南](README.md) · [SignBridge](../../../README_zh.md)

[核心理念](CORE_IDEA.md) · [核心架构](PROJECT_ARCHITECTURE.md) · [术语表](GLOSSARY.md)

[手语识别模型服务 · KSL / ASL](../../../sample/backend/model_server/sign_video/README.md) · [FastAPI](../../../sample/backend/model_server/sign_video/api.py)

每个命令块都从仓库根目录开始，在单独的终端中运行。

## 手语视频服务器

两个示例均提供七种界面语言。切换界面语言会保留已选的手语、语音和服务器设置。

视频服务器、网页输入框和工作室依次检查网址中的 `lang` 参数、已保存的界面语言和浏览器的首选语言列表，使用第一个受支持的语言。若均不匹配，界面默认使用英语。

`?lang=zh` · 한국어 · English · 日本語 · 简体中文 · Français · Deutsch · Español

```sh
cd sample/backend/model_server
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements-video.txt
SIGN_VIDEO_PROVIDER=preview python -m uvicorn main:app --host 127.0.0.1 --port 8765 --no-access-log
```

[启动服务器后打开视频示例](http://127.0.0.1:8765/?lang=zh)

预览模式只检查视频。要识别韩国手语（KSL）或美国手语（ASL），请连接支持相应手语的模型。

## React · Capacitor

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

[网页输入框](http://localhost:5173/input.html?lang=zh) · [工作室](http://localhost:5173/?lang=zh) · [Vite](../../../sample/backend/web_app/README.md)

试用常用语、手语和语音输入，然后复制或朗读消息。听写和朗读支持的语言因浏览器和设备而异。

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
