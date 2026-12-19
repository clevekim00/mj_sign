# SignGemma 调研记录

[한국어](../ko/SIGN_GEMMA_RESEARCH.md) · [English](../en/SIGN_GEMMA_RESEARCH.md) · [日本語](../ja/SIGN_GEMMA_RESEARCH.md) · **简体中文** · [Français](../fr/SIGN_GEMMA_RESEARCH.md) · [Deutsch](../de/SIGN_GEMMA_RESEARCH.md) · [Español](../es/SIGN_GEMMA_RESEARCH.md)

[用户与开发者指南](README.md) · [SignBridge](../../../README_zh.md)

## 2026-04-27

当时的报道介绍了美国手语转英语。调研未确认官方权重、韩国手语支持或关键点接口。下方为本项目自定义格式。

```proto
message LandmarkFrame {
  int64 timestamp_ms = 1;
  repeated Point3D left_hand = 2;
  repeated Point3D right_hand = 3;
  repeated Point3D pose = 4;
  repeated Point3D face_contour = 5;
}
```

接入前检查许可及输入类型（视频或关键点），使用适配器转换，并按手语记录评估结果和模型版本。

## 原调研参考资料

- [Google DeepMind Gemma page](https://deepmind.google/models/gemma/)
- [Gadgets360 SignGemma report](https://www.gadgets360.com/ai/news/google-signgemma-ai-model-translate-sign-language-to-spoken-text-unveiled-8537400)
- [Slator SignGemma report](https://slator.com/google-invites-feedback-for-signgemma-a-new-ai-sign-language-translation-model/)
- [Google Developers Blog: Gemma models in Keras](https://developers.googleblog.com/en/introducing-gemma-models-in-keras/)
- [Google Developers Blog: Gemma 3 developer guide](https://developers.googleblog.com/introducing-gemma3/)
- [Google AI Edge Holistic Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/holistic_landmarker)
- [MediaPipe Hands reference](https://chuoling.github.io/mediapipe/solutions/hands.html)

[模型服务协议](MODEL_PROTOCOL.md) · [添加语言和模型](LANGUAGE_MODEL_GUIDE.md)

---

**原始文档**
[docs/embedded/SIGN_GEMMA_RESEARCH.md](../../../docs/embedded/SIGN_GEMMA_RESEARCH.md) · [docs/embedded/SIGN_GEMMA_RESEARCH_KO.md](../../../docs/embedded/SIGN_GEMMA_RESEARCH_KO.md)
