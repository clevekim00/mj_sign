# Alternar entre reconocimiento local y remoto

[한국어](../ko/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [English](../en/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [日本語](../ja/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [简体中文](../zh/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [Français](../fr/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [Deutsch](../de/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · **Español**

[Guía de uso y desarrollo](README.md) · [SignBridge](../../../README_es.md)

Ambos modos reciben `LandmarkFrame` y devuelven `TranslationResult`. Suscríbete antes de iniciar. Cierra el segmento y espera el resultado final antes de detener el motor.

```text
events.listen → start → recognize × N → endSegment → is_final → stop
```

## EmbeddedSignRecognitionEngine

La aplicación aporta el modelo y la función de inferencia. El procesamiento local respeta el orden de llegada con un límite predeterminado de cuatro solicitudes pendientes. Identifica los resultados simulados.

## BackendSignRecognitionEngine

El servidor usa WebSocket. Cierra la suscripción y la sesión anteriores y vuelve a crear el componente con `ValueKey(mode)`. Prueba que una desconexión descarte los resultados antiguos.

```sh
cd sample/embedded/flutter_app
flutter pub get
flutter run -t lib/dual_mode_main.dart -d chrome
```

[sign_recognition_engine.dart](../../../sign/embedded/lib/src/sign_recognition_engine.dart) · [dual_mode_recognition_sample.dart](../../../sample/embedded/flutter_app/lib/samples/dual_mode_recognition_sample.dart)

[Ejecutar los ejemplos web y móviles](SAMPLES.md) · [Demostración del servidor y la aplicación](SIGN_GEMMA_APP_DEMO.md) · [Transmisión y recuperación de errores](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md)

---

**Documentos originales**
[docs/DUAL_MODE_SIGN_RECOGNITION_DESIGN_KO.md](../../../docs/DUAL_MODE_SIGN_RECOGNITION_DESIGN_KO.md) · [sample/embedded/README.md](../../../sample/embedded/README.md) · [blueprint-dual-mode-sign-recognition.md](../../../blueprint-dual-mode-sign-recognition.md)
