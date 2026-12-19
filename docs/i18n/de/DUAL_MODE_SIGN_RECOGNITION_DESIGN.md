# Zwischen lokaler Erkennung und Server wechseln

[한국어](../ko/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [English](../en/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [日本語](../ja/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [简体中文](../zh/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [Français](../fr/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · **Deutsch** · [Español](../es/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md)

[Handbuch für Anwender und Entwickler](README.md) · [SignBridge](../../../README_de.md)

Beide Modi verarbeiten `LandmarkFrame` und liefern `TranslationResult`. Abonnieren Sie Ereignisse vor dem Start. Beenden Sie das Segment und warten Sie vor dem Stoppen auf das Endergebnis.

```text
events.listen → start → recognize × N → endSegment → is_final → stop
```

## EmbeddedSignRecognitionEngine

Die App liefert Modell und Inferenzfunktion. Die Offline-Verarbeitung folgt der Eingangsreihenfolge mit standardmäßig vier Warteplätzen. Kennzeichnen Sie simulierte Ergebnisse.

## BackendSignRecognitionEngine

Der Server nutzt WebSocket. Schließen Sie Abonnement und Sitzung und erstellen Sie das Widget mit `ValueKey(mode)` neu. Testen Sie, ob nach einem Abbruch alte Ergebnisse verworfen werden.

```sh
cd sample/embedded/flutter_app
flutter pub get
flutter run -t lib/dual_mode_main.dart -d chrome
```

[sign_recognition_engine.dart](../../../sign/embedded/lib/src/sign_recognition_engine.dart) · [dual_mode_recognition_sample.dart](../../../sample/embedded/flutter_app/lib/samples/dual_mode_recognition_sample.dart)

[Web- und App-Beispiele ausführen](SAMPLES.md) · [Server und App ausprobieren](SIGN_GEMMA_APP_DEMO.md) · [Streaming und Fehlerbehebung](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md)

---

**Originaldokumente**
[docs/DUAL_MODE_SIGN_RECOGNITION_DESIGN_KO.md](../../../docs/DUAL_MODE_SIGN_RECOGNITION_DESIGN_KO.md) · [sample/embedded/README.md](../../../sample/embedded/README.md) · [blueprint-dual-mode-sign-recognition.md](../../../blueprint-dual-mode-sign-recognition.md)
