# Run the web and app samples

[한국어](../ko/SAMPLES.md) · **English** · [日本語](../ja/SAMPLES.md) · [简体中文](../zh/SAMPLES.md) · [Français](../fr/SAMPLES.md) · [Deutsch](../de/SAMPLES.md) · [Español](../es/SAMPLES.md)

[User and developer guide](README.md) · [SignBridge](../../../README_en.md)

[Core idea](CORE_IDEA.md) · [Architecture](PROJECT_ARCHITECTURE.md) · [Glossary](GLOSSARY.md)

[Serving sign recognition models · KSL / ASL](../../../sample/backend/model_server/sign_video/README.md) · [FastAPI](../../../sample/backend/model_server/sign_video/api.py)

Start each command block in a separate terminal at the repository root.

## Sign video server

Both samples offer seven interface languages. Changing the display language keeps your selected sign language, voice and server settings.

The video server, web input and studio use the first supported language from the URL’s `lang` parameter, your saved display language and your browser’s language preferences, in that order. If none match, the interface opens in English.

`?lang=en` · 한국어 · English · 日本語 · 简体中文 · Français · Deutsch · Español

```sh
cd sample/backend/model_server
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements-video.txt
SIGN_VIDEO_PROVIDER=preview python -m uvicorn main:app --host 127.0.0.1 --port 8765 --no-access-log
```

[Open the video sample after starting the server](http://127.0.0.1:8765/?lang=en)

Preview mode only checks the video. For recognition, connect a model that supports Korean Sign Language (KSL) or American Sign Language (ASL).

## React · Capacitor

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

[Web input](http://localhost:5173/input.html?lang=en) · [Studio](http://localhost:5173/?lang=en) · [Vite](../../../sample/backend/web_app/README.md)

Insert a phrase, sign or dictate, then copy the message or read it aloud. Dictation and voice availability depend on your browser and device.

[InputComposer.tsx](../../../sample/backend/web_app/src/InputComposer.tsx) · `npm run build:input` → `dist/LinguaSign.html`

Use Node 24 for tests. For devices, set `VITE_SIGN_BRIDGE_HOST` to a reachable host and port before building. Configure WSS and allowed origins. Open the Android or iOS project after copying.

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

The default `DemoLandmarkFrameSource` sends fixtures. Inject a camera extractor through `createSource`. Replace the empty array below with frames extracted from each image. Check mirroring and batch size.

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

## Legacy web simulator

```sh
cd sample/backend/web
python3 -m http.server 8091
```

[localhost:8091](http://localhost:8091) · LandmarkVisualizer · SystemMetrics · TranslationFeed

Landmarks, performance figures and translations here are simulated.

[Switch between on-device and server recognition](DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [Write a message by signing or dictating](SIGN_INPUT_GUIDE.md) · [Run the server and app demo](SIGN_GEMMA_APP_DEMO.md)

---

**Source documents**
[sample/README.md](../../../sample/README.md) · [sample/embedded/flutter_app/README.md](../../../sample/embedded/flutter_app/README.md) · [sample/backend/web/README.md](../../../sample/backend/web/README.md) · [sample/backend/web/DETAILED_GUIDE.md](../../../sample/backend/web/DETAILED_GUIDE.md) · [sample/backend/web_app/README.md](../../../sample/backend/web_app/README.md)
