# SignGemma research notes

[한국어](../ko/SIGN_GEMMA_RESEARCH.md) · **English** · [日本語](../ja/SIGN_GEMMA_RESEARCH.md) · [简体中文](../zh/SIGN_GEMMA_RESEARCH.md) · [Français](../fr/SIGN_GEMMA_RESEARCH.md) · [Deutsch](../de/SIGN_GEMMA_RESEARCH.md) · [Español](../es/SIGN_GEMMA_RESEARCH.md)

[User and developer guide](README.md) · [SignBridge](../../../README_en.md)

## 2026-04-27

The reports reviewed at the time described ASL to English. The review could not verify official weights, KSL coverage or a landmark interface. The format below belongs to this project.

```proto
message LandmarkFrame {
  int64 timestamp_ms = 1;
  repeated Point3D left_hand = 2;
  repeated Point3D right_hand = 3;
  repeated Point3D pose = 4;
  repeated Point3D face_contour = 5;
}
```

Before integration, check the license and whether the model takes video or landmarks. Convert inputs in the adapter. Record results per sign language and model version.

## References from the review

- [Google DeepMind Gemma page](https://deepmind.google/models/gemma/)
- [Gadgets360 SignGemma report](https://www.gadgets360.com/ai/news/google-signgemma-ai-model-translate-sign-language-to-spoken-text-unveiled-8537400)
- [Slator SignGemma report](https://slator.com/google-invites-feedback-for-signgemma-a-new-ai-sign-language-translation-model/)
- [Google Developers Blog: Gemma models in Keras](https://developers.googleblog.com/en/introducing-gemma-models-in-keras/)
- [Google Developers Blog: Gemma 3 developer guide](https://developers.googleblog.com/introducing-gemma3/)
- [Google AI Edge Holistic Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/holistic_landmarker)
- [MediaPipe Hands reference](https://chuoling.github.io/mediapipe/solutions/hands.html)

[Model server protocol](MODEL_PROTOCOL.md) · [Add a language and model](LANGUAGE_MODEL_GUIDE.md)

---

**Source documents**
[docs/embedded/SIGN_GEMMA_RESEARCH.md](../../../docs/embedded/SIGN_GEMMA_RESEARCH.md) · [docs/embedded/SIGN_GEMMA_RESEARCH_KO.md](../../../docs/embedded/SIGN_GEMMA_RESEARCH_KO.md)
