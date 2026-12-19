# SignGemma 調査記録

[한국어](../ko/SIGN_GEMMA_RESEARCH.md) · [English](../en/SIGN_GEMMA_RESEARCH.md) · **日本語** · [简体中文](../zh/SIGN_GEMMA_RESEARCH.md) · [Français](../fr/SIGN_GEMMA_RESEARCH.md) · [Deutsch](../de/SIGN_GEMMA_RESEARCH.md) · [Español](../es/SIGN_GEMMA_RESEARCH.md)

[ユーザー・開発者ガイド](README.md) · [SignBridge](../../../README_ja.md)

## 2026-04-27

当時の資料は米国手話から英語への変換を紹介していました。公式の重み、韓国手話対応、座標入力仕様は確認できませんでした。以下は本プロジェクト独自の形式です。

```proto
message LandmarkFrame {
  int64 timestamp_ms = 1;
  repeated Point3D left_hand = 2;
  repeated Point3D right_hand = 3;
  repeated Point3D pose = 4;
  repeated Point3D face_contour = 5;
}
```

統合前にライセンスと入力形式（動画か座標）を確認し、アダプターで変換します。手話ごとに評価結果とモデル版を記録します。

## 当時の参考資料

- [Google DeepMind Gemma page](https://deepmind.google/models/gemma/)
- [Gadgets360 SignGemma report](https://www.gadgets360.com/ai/news/google-signgemma-ai-model-translate-sign-language-to-spoken-text-unveiled-8537400)
- [Slator SignGemma report](https://slator.com/google-invites-feedback-for-signgemma-a-new-ai-sign-language-translation-model/)
- [Google Developers Blog: Gemma models in Keras](https://developers.googleblog.com/en/introducing-gemma-models-in-keras/)
- [Google Developers Blog: Gemma 3 developer guide](https://developers.googleblog.com/introducing-gemma3/)
- [Google AI Edge Holistic Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/holistic_landmarker)
- [MediaPipe Hands reference](https://chuoling.github.io/mediapipe/solutions/hands.html)

[モデルサーバー通信仕様](MODEL_PROTOCOL.md) · [言語とモデルの追加](LANGUAGE_MODEL_GUIDE.md)

---

**原文**
[docs/embedded/SIGN_GEMMA_RESEARCH.md](../../../docs/embedded/SIGN_GEMMA_RESEARCH.md) · [docs/embedded/SIGN_GEMMA_RESEARCH_KO.md](../../../docs/embedded/SIGN_GEMMA_RESEARCH_KO.md)
