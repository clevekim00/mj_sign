# Ejecutar los ejemplos web y móviles

[한국어](../ko/SAMPLES.md) · [English](../en/SAMPLES.md) · [日本語](../ja/SAMPLES.md) · [简体中文](../zh/SAMPLES.md) · [Français](../fr/SAMPLES.md) · [Deutsch](../de/SAMPLES.md) · **Español**

[Guía de uso y desarrollo](README.md) · [SignBridge](../../../README_es.md)

Ejecuta cada bloque en una terminal independiente desde la raíz del repositorio.

## React · Capacitor

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

Abre `/input.html` en Vite. Prueba frases, signos o dictado y copia el mensaje o escúchalo. El idioma cambia las frases, la voz y el perfil del servidor. La interfaz está en coreano.

[InputComposer.tsx](../../../sample/backend/web_app/src/InputComposer.tsx) · `npm run build:input` → `dist/LinguaSign.html`

Usa Node 24 para las pruebas. Para dispositivos físicos, configura un host y puerto accesibles en `VITE_SIGN_BRIDGE_HOST` antes de compilar. Configura WSS y los orígenes permitidos. Tras copiar, abre el proyecto Android o iOS.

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

`DemoLandmarkFrameSource` envía datos de prueba. Inyecta el extractor de cámara mediante `createSource`. Sustituye la lista vacía por fotogramas extraídos de cada imagen. Revisa la inversión horizontal y el tamaño del lote.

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

## Simulador web anterior

```sh
cd sample/backend/web
python3 -m http.server 8091
```

[localhost:8091](http://localhost:8091) · LandmarkVisualizer · SystemMetrics · TranslationFeed

Las coordenadas, las métricas y las traducciones son simuladas.

[Alternar entre reconocimiento local y remoto](DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [Escribir mensajes con signos o dictado](SIGN_INPUT_GUIDE.md) · [Demostración del servidor y la aplicación](SIGN_GEMMA_APP_DEMO.md)

---

**Documentos originales**
[sample/README.md](../../../sample/README.md) · [sample/embedded/flutter_app/README.md](../../../sample/embedded/flutter_app/README.md) · [sample/backend/web/README.md](../../../sample/backend/web/README.md) · [sample/backend/web/DETAILED_GUIDE.md](../../../sample/backend/web/DETAILED_GUIDE.md) · [sample/backend/web_app/README.md](../../../sample/backend/web_app/README.md)
