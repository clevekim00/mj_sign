# Web- und App-Beispiele ausführen

[한국어](../ko/SAMPLES.md) · [English](../en/SAMPLES.md) · [日本語](../ja/SAMPLES.md) · [简体中文](../zh/SAMPLES.md) · [Français](../fr/SAMPLES.md) · **Deutsch** · [Español](../es/SAMPLES.md)

[Handbuch für Anwender und Entwickler](README.md) · [SignBridge](../../../README_de.md)

Führen Sie jeden Block in einem eigenen Terminal im Stammverzeichnis des Repositorys aus.

## React · Capacitor

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

Öffnen Sie `/input.html` auf dem Vite-Server. Nutzen Sie Textbausteine, Gebärden oder Diktat, um die Nachricht zu kopieren oder vorlesen zu lassen. Die Sprachwahl ändert Textbausteine, Sprache und Serverprofil. Die Oberfläche bleibt Koreanisch.

[InputComposer.tsx](../../../sample/backend/web_app/src/InputComposer.tsx) · `npm run build:input` → `dist/LinguaSign.html`

Testen Sie mit Node 24. Setzen Sie `VITE_SIGN_BRIDGE_HOST` vor dem Build auf einen erreichbaren Host samt Port. Konfigurieren Sie WSS und zulässige Ursprünge. Öffnen Sie nach dem Kopieren das Android- oder iOS-Projekt.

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

`DemoLandmarkFrameSource` sendet Testdaten. Übergeben Sie den Kameraextraktor über `createSource`. Ersetzen Sie die leere Liste durch die aus jedem Bild extrahierten Frames. Prüfen Sie Spiegelung und Stapelgröße.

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

## Älterer Websimulator

```sh
cd sample/backend/web
python3 -m http.server 8091
```

[localhost:8091](http://localhost:8091) · LandmarkVisualizer · SystemMetrics · TranslationFeed

Koordinaten, Messwerte und Übersetzungen sind simuliert.

[Zwischen lokaler Erkennung und Server wechseln](DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [Nachrichten mit Gebärden oder Diktat schreiben](SIGN_INPUT_GUIDE.md) · [Server und App ausprobieren](SIGN_GEMMA_APP_DEMO.md)

---

**Originaldokumente**
[sample/README.md](../../../sample/README.md) · [sample/embedded/flutter_app/README.md](../../../sample/embedded/flutter_app/README.md) · [sample/backend/web/README.md](../../../sample/backend/web/README.md) · [sample/backend/web/DETAILED_GUIDE.md](../../../sample/backend/web/DETAILED_GUIDE.md) · [sample/backend/web_app/README.md](../../../sample/backend/web_app/README.md)
