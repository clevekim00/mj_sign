# Recherche zu SignGemma

[한국어](../ko/SIGN_GEMMA_RESEARCH.md) · [English](../en/SIGN_GEMMA_RESEARCH.md) · [日本語](../ja/SIGN_GEMMA_RESEARCH.md) · [简体中文](../zh/SIGN_GEMMA_RESEARCH.md) · [Français](../fr/SIGN_GEMMA_RESEARCH.md) · **Deutsch** · [Español](../es/SIGN_GEMMA_RESEARCH.md)

[Handbuch für Anwender und Entwickler](README.md) · [SignBridge](../../../README_de.md)

## 2026-04-27

Die damaligen Berichte beschrieben ASL auf Englisch. Offizielle Gewichte, KSL-Unterstützung und eine Schnittstelle für Körperpunkte blieben unbestätigt. Das folgende Format stammt aus diesem Projekt.

```proto
message LandmarkFrame {
  int64 timestamp_ms = 1;
  repeated Point3D left_hand = 2;
  repeated Point3D right_hand = 3;
  repeated Point3D pose = 4;
  repeated Point3D face_contour = 5;
}
```

Prüfen Sie Lizenz und Eingabeformat (Video oder Koordinaten). Konvertieren Sie im Adapter und dokumentieren Sie Ergebnisse je Gebärdensprache und Modellversion.

## Quellen der Recherche

- [Google DeepMind Gemma page](https://deepmind.google/models/gemma/)
- [Gadgets360 SignGemma report](https://www.gadgets360.com/ai/news/google-signgemma-ai-model-translate-sign-language-to-spoken-text-unveiled-8537400)
- [Slator SignGemma report](https://slator.com/google-invites-feedback-for-signgemma-a-new-ai-sign-language-translation-model/)
- [Google Developers Blog: Gemma models in Keras](https://developers.googleblog.com/en/introducing-gemma-models-in-keras/)
- [Google Developers Blog: Gemma 3 developer guide](https://developers.googleblog.com/introducing-gemma3/)
- [Google AI Edge Holistic Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/holistic_landmarker)
- [MediaPipe Hands reference](https://chuoling.github.io/mediapipe/solutions/hands.html)

[Protokoll des Modellservers](MODEL_PROTOCOL.md) · [Sprache und Modell hinzufügen](LANGUAGE_MODEL_GUIDE.md)

---

**Originaldokumente**
[docs/embedded/SIGN_GEMMA_RESEARCH.md](../../../docs/embedded/SIGN_GEMMA_RESEARCH.md) · [docs/embedded/SIGN_GEMMA_RESEARCH_KO.md](../../../docs/embedded/SIGN_GEMMA_RESEARCH_KO.md)
