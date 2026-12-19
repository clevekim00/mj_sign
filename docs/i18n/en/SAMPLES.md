# Run the web and app samples

[한국어](../ko/SAMPLES.md) · **English** · [日本語](../ja/SAMPLES.md) · [简体中文](../zh/SAMPLES.md) · [Français](../fr/SAMPLES.md) · [Deutsch](../de/SAMPLES.md) · [Español](../es/SAMPLES.md)

[User and developer guide](README.md) · [SignBridge](../../../README_en.md)

Start each command block in a separate terminal at the repository root.

## React · Capacitor

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

Open `/input.html` on the Vite origin. Insert a phrase, sign or dictate, then copy the message or read it aloud. The selector changes phrases, speech and the server profile. Controls are in Korean.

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
