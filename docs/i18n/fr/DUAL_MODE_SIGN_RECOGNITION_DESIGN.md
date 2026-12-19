# Passer du traitement local au serveur

[한국어](../ko/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [English](../en/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [日本語](../ja/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [简体中文](../zh/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · **Français** · [Deutsch](../de/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [Español](../es/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md)

[Guide utilisateur et développeur](README.md) · [SignBridge](../../../README_fr.md)

Les deux modes reçoivent des `LandmarkFrame` et renvoient un `TranslationResult`. Abonnez-vous avant le démarrage. Terminez le segment et attendez le résultat final avant l’arrêt.

```text
events.listen → start → recognize × N → endSegment → is_final → stop
```

## EmbeddedSignRecognitionEngine

Fournissez le modèle et la fonction d’inférence dans l’application. Le moteur traite les demandes hors ligne dans l’ordre d’arrivée, avec quatre en attente par défaut. Signalez les simulations.

## BackendSignRecognitionEngine

Le serveur utilise WebSocket. Fermez l’abonnement et la session avant de recréer le widget avec `ValueKey(mode)`. Testez une déconnexion pour exclure toute insertion tardive.

```sh
cd sample/embedded/flutter_app
flutter pub get
flutter run -t lib/dual_mode_main.dart -d chrome
```

[sign_recognition_engine.dart](../../../sign/embedded/lib/src/sign_recognition_engine.dart) · [dual_mode_recognition_sample.dart](../../../sample/embedded/flutter_app/lib/samples/dual_mode_recognition_sample.dart)

[Exécuter les exemples web et mobiles](SAMPLES.md) · [Démonstration du serveur et de l’application](SIGN_GEMMA_APP_DEMO.md) · [Flux en temps réel et reprise sur erreur](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md)

---

**Documents sources**
[docs/DUAL_MODE_SIGN_RECOGNITION_DESIGN_KO.md](../../../docs/DUAL_MODE_SIGN_RECOGNITION_DESIGN_KO.md) · [sample/embedded/README.md](../../../sample/embedded/README.md) · [blueprint-dual-mode-sign-recognition.md](../../../blueprint-dual-mode-sign-recognition.md)
