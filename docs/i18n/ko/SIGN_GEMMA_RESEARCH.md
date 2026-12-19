# SignGemma 조사 기록

**한국어** · [English](../en/SIGN_GEMMA_RESEARCH.md) · [日本語](../ja/SIGN_GEMMA_RESEARCH.md) · [简体中文](../zh/SIGN_GEMMA_RESEARCH.md) · [Français](../fr/SIGN_GEMMA_RESEARCH.md) · [Deutsch](../de/SIGN_GEMMA_RESEARCH.md) · [Español](../es/SIGN_GEMMA_RESEARCH.md)

[사용자·개발자 안내서](README.md) · [SignBridge](../../../README_ko.md)

## 2026-04-27

당시 조사한 자료는 미국수어에서 영어로 변환하는 사례를 소개했습니다. 공식 가중치, 한국수어 지원, 좌표 입력 규격은 확인하지 못했습니다. 아래는 이 프로젝트의 자체 데이터 형식입니다.

```proto
message LandmarkFrame {
  int64 timestamp_ms = 1;
  repeated Point3D left_hand = 2;
  repeated Point3D right_hand = 3;
  repeated Point3D pose = 4;
  repeated Point3D face_contour = 5;
}
```

연동 전에 라이선스와 입력 방식(영상 또는 좌표)을 확인하고 어댑터에서 변환합니다. 수어별 평가 결과와 모델 버전을 함께 기록합니다.

## 당시 참고 자료

- [Google DeepMind Gemma page](https://deepmind.google/models/gemma/)
- [Gadgets360 SignGemma report](https://www.gadgets360.com/ai/news/google-signgemma-ai-model-translate-sign-language-to-spoken-text-unveiled-8537400)
- [Slator SignGemma report](https://slator.com/google-invites-feedback-for-signgemma-a-new-ai-sign-language-translation-model/)
- [Google Developers Blog: Gemma models in Keras](https://developers.googleblog.com/en/introducing-gemma-models-in-keras/)
- [Google Developers Blog: Gemma 3 developer guide](https://developers.googleblog.com/introducing-gemma3/)
- [Google AI Edge Holistic Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/holistic_landmarker)
- [MediaPipe Hands reference](https://chuoling.github.io/mediapipe/solutions/hands.html)

[모델 서버 통신 규약](MODEL_PROTOCOL.md) · [언어와 모델 추가](LANGUAGE_MODEL_GUIDE.md)

---

**관련 원문**
[docs/embedded/SIGN_GEMMA_RESEARCH.md](../../../docs/embedded/SIGN_GEMMA_RESEARCH.md) · [docs/embedded/SIGN_GEMMA_RESEARCH_KO.md](../../../docs/embedded/SIGN_GEMMA_RESEARCH_KO.md)
