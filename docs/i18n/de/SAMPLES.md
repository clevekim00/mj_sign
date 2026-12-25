# Web- und App-Beispiele ausführen

[한국어](../ko/SAMPLES.md) · [English](../en/SAMPLES.md) · [日本語](../ja/SAMPLES.md) · [简体中文](../zh/SAMPLES.md) · [Français](../fr/SAMPLES.md) · **Deutsch** · [Español](../es/SAMPLES.md)

[Handbuch für Anwender und Entwickler](README.md) · [SignBridge](../../../README_de.md)

[Grundidee](CORE_IDEA.md) · [Architektur](PROJECT_ARCHITECTURE.md) · [Glossar](GLOSSARY.md)

[Modelle zur Gebärdenspracherkennung bereitstellen · KSL / ASL](../../../sample/backend/model_server/sign_video/README.md) · [FastAPI](../../../sample/backend/model_server/sign_video/api.py)

Führen Sie jeden Block in einem eigenen Terminal im Stammverzeichnis des Repositorys aus.

## Videoserver für Gebärdensprache

Beide Beispiele bieten sieben Anzeigesprachen. Beim Wechsel bleiben Gebärdensprache, Stimme und Serverprofil erhalten.

Videoserver, Web-Eingabefeld und Studio prüfen zuerst den URL-Parameter `lang`, dann die gespeicherte Anzeigesprache und schließlich die Sprachliste des Browsers. Sie verwenden die erste unterstützte Sprache. Gibt es keinen Treffer, erscheint die Oberfläche auf Englisch.

`?lang=de` · 한국어 · English · 日本語 · 简体中文 · Français · Deutsch · Español

```sh
cd sample/backend/model_server
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements-video.txt
SIGN_VIDEO_PROVIDER=preview python -m uvicorn main:app --host 127.0.0.1 --port 8765 --no-access-log
```

[Videobeispiel nach dem Serverstart öffnen](http://127.0.0.1:8765/?lang=de)

Die Vorschau prüft nur das Video. Für die Erkennung benötigen Sie ein Modell für Koreanische Gebärdensprache (KSL) oder Amerikanische Gebärdensprache (ASL).

## React · Capacitor

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

[Web-Eingabefeld](http://localhost:5173/input.html?lang=de) · [Studio](http://localhost:5173/?lang=de) · [Vite](../../../sample/backend/web_app/README.md)

Nutzen Sie Textbausteine, Gebärden oder Diktat und kopieren Sie die Nachricht oder lassen Sie sie vorlesen. Verfügbare Sprachen für Diktat und Vorlesen hängen von Browser und Gerät ab.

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
