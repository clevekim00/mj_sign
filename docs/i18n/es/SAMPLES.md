# Ejecutar los ejemplos web y móviles

[한국어](../ko/SAMPLES.md) · [English](../en/SAMPLES.md) · [日本語](../ja/SAMPLES.md) · [简体中文](../zh/SAMPLES.md) · [Français](../fr/SAMPLES.md) · [Deutsch](../de/SAMPLES.md) · **Español**

[Guía de uso y desarrollo](README.md) · [SignBridge](../../../README_es.md)

[Idea central](CORE_IDEA.md) · [Arquitectura](PROJECT_ARCHITECTURE.md) · [Glosario](GLOSSARY.md)

[Servicio de modelos de reconocimiento de signos · KSL / ASL](../../../sample/backend/model_server/sign_video/README.md) · [FastAPI](../../../sample/backend/model_server/sign_video/api.py)

Ejecuta cada bloque en una terminal independiente desde la raíz del repositorio.

## Servidor de vídeo de lengua de signos

Ambos ejemplos ofrecen siete idiomas de interfaz. Cambiar el idioma de la pantalla mantiene la lengua de signos, la voz y el perfil de servidor elegidos.

El servidor de vídeo, el campo de entrada web y el estudio comprueban primero el parámetro `lang` de la URL, luego el idioma guardado y por último las preferencias del navegador. Se usa el primer idioma compatible. Si ninguno coincide, la interfaz se muestra en inglés.

`?lang=es` · 한국어 · English · 日本語 · 简体中文 · Français · Deutsch · Español

```sh
cd sample/backend/model_server
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements-video.txt
SIGN_VIDEO_PROVIDER=preview python -m uvicorn main:app --host 127.0.0.1 --port 8765 --no-access-log
```

[Abrir el ejemplo de vídeo tras iniciar el servidor](http://127.0.0.1:8765/?lang=es)

La vista previa solo comprueba el vídeo. Para reconocer signos, conecta un modelo compatible con la lengua de signos coreana (KSL) o estadounidense (ASL).

## React · Capacitor

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

[Entrada web](http://localhost:5173/input.html?lang=es) · [Estudio](http://localhost:5173/?lang=es) · [Vite](../../../sample/backend/web_app/README.md)

Prueba frases, signos o dictado y copia el mensaje o escúchalo. Los idiomas de dictado y lectura en voz alta dependen del navegador y del dispositivo.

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
