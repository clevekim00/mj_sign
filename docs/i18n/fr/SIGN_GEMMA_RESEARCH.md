# Notes de recherche sur SignGemma

[한국어](../ko/SIGN_GEMMA_RESEARCH.md) · [English](../en/SIGN_GEMMA_RESEARCH.md) · [日本語](../ja/SIGN_GEMMA_RESEARCH.md) · [简体中文](../zh/SIGN_GEMMA_RESEARCH.md) · **Français** · [Deutsch](../de/SIGN_GEMMA_RESEARCH.md) · [Español](../es/SIGN_GEMMA_RESEARCH.md)

[Guide utilisateur et développeur](README.md) · [SignBridge](../../../README_fr.md)

## 2026-04-27

Les articles étudiés décrivaient la traduction de l’ASL vers l’anglais. L’étude ne confirmait ni les poids officiels, ni la prise en charge de la KSL, ni une interface de points clés. Ce format est propre au projet.

```proto
message LandmarkFrame {
  int64 timestamp_ms = 1;
  repeated Point3D left_hand = 2;
  repeated Point3D right_hand = 3;
  repeated Point3D pose = 4;
  repeated Point3D face_contour = 5;
}
```

Vérifiez la licence et le type d’entrée (vidéo ou points clés). Convertissez dans l’adaptateur. Consignez résultats et version par langue signée.

## Sources de l’étude

- [Google DeepMind Gemma page](https://deepmind.google/models/gemma/)
- [Gadgets360 SignGemma report](https://www.gadgets360.com/ai/news/google-signgemma-ai-model-translate-sign-language-to-spoken-text-unveiled-8537400)
- [Slator SignGemma report](https://slator.com/google-invites-feedback-for-signgemma-a-new-ai-sign-language-translation-model/)
- [Google Developers Blog: Gemma models in Keras](https://developers.googleblog.com/en/introducing-gemma-models-in-keras/)
- [Google Developers Blog: Gemma 3 developer guide](https://developers.googleblog.com/introducing-gemma3/)
- [Google AI Edge Holistic Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/holistic_landmarker)
- [MediaPipe Hands reference](https://chuoling.github.io/mediapipe/solutions/hands.html)

[Protocole du serveur de modèles](MODEL_PROTOCOL.md) · [Ajouter une langue et un modèle](LANGUAGE_MODEL_GUIDE.md)

---

**Documents sources**
[docs/embedded/SIGN_GEMMA_RESEARCH.md](../../../docs/embedded/SIGN_GEMMA_RESEARCH.md) · [docs/embedded/SIGN_GEMMA_RESEARCH_KO.md](../../../docs/embedded/SIGN_GEMMA_RESEARCH_KO.md)
