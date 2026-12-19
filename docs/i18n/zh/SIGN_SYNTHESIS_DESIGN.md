# 从文本或语音生成手语动作

[한국어](../ko/SIGN_SYNTHESIS_DESIGN.md) · [English](../en/SIGN_SYNTHESIS_DESIGN.md) · [日本語](../ja/SIGN_SYNTHESIS_DESIGN.md) · **简体中文** · [Français](../fr/SIGN_SYNTHESIS_DESIGN.md) · [Deutsch](../de/SIGN_SYNTHESIS_DESIGN.md) · [Español](../es/SIGN_SYNTHESIS_DESIGN.md)

[用户与开发者指南](README.md) · [SignBridge](../../../README_zh.md)

T2S 和 STS 生成手语动作。朗读功能（TTS）将文字转成语音。默认模拟动作仅用于播放测试。

## T2S

```text
POST /api/v2/sign/synthesize
```

```json
{
  "session_id": "t2s-ko-demo",
  "source_type": "text",
  "text": "내일 병원에 가야 합니다.",
  "locale": "ko-KR",
  "sign_language": "ksl",
  "model_profile": "sign-gemma-ko",
  "output_format": "landmarks",
  "protocol_version": "signbridge-synthesis-v1"
}
```

## STS

```text
POST /api/v2/speech/sign
```

```json
{
  "session_id": "sts-en-demo",
  "source_type": "speech",
  "transcript": "I need help tomorrow.",
  "audio_b64": null,
  "locale": "en-US",
  "sign_language": "asl",
  "model_profile": "sign-gemma",
  "output_format": "landmarks",
  "protocol_version": "signbridge-synthesis-v1"
}
```

优先使用 `transcript`。仅发送 `audio_b64` 时，实际转写需要外部 ASR。响应示例省略了帧列表。

```json
{
  "session_id": "t2s-ko-demo",
  "event_type": "synthesis_result",
  "source_type": "text",
  "text": "내일 병원에 가야 합니다.",
  "locale": "ko-KR",
  "sign_language": "ksl",
  "model_profile": "sign-gemma-ko",
  "protocol_version": "signbridge-synthesis-v1",
  "sign_plan": {
    "glosses": ["내일", "병원", "가다"],
    "non_manual_markers": ["neutral"],
    "grammar_note": "Mock KSL-compatible gloss order. Replace with a language-specific planner before production."
  },
  "motion": {
    "format": "landmark-frames",
    "fps": 12,
    "frame_count": 24,
    "frames": []
  },
  "is_final": true,
  "confidence": 0.82,
  "error": null
}
```

## SignSynthesisProvider

```java
SignSynthesisResult synthesize(SignSynthesisRequest request)
```

```properties
sign.synthesis.provider=mock
sign.synthesis.asr-provider=mock
sign.synthesis.base-url=http://localhost:8010
sign.synthesis.asr-base-url=http://localhost:8011
sign.synthesis.synthesize-path=/api/v2/sign/synthesize
sign.synthesis.asr-path=/api/v2/speech/transcribe
```

通过 `application-synthesis-http.properties` 连接外部服务。按手语规划语序、表情和时长，在 Flutter 和网页上按 `timestamp_ms` 查看手、姿态和面部坐标。

```dart
final result = SignSynthesisResult.fromJson(responseJson);

SignOutputWidget(
  frames: result.frames,
  placeholder: 'T2S/STS motion을 기다리는 중입니다.',
)
```

[添加语言和模型](LANGUAGE_MODEL_GUIDE.md) · [运行网页和应用示例](SAMPLES.md) · [用手语或语音输入消息](SIGN_INPUT_GUIDE.md)

---

**原始文档**
[docs/backend/SIGN_SYNTHESIS_DESIGN.md](../../../docs/backend/SIGN_SYNTHESIS_DESIGN.md) · [docs/backend/SIGN_SYNTHESIS_DESIGN_KO.md](../../../docs/backend/SIGN_SYNTHESIS_DESIGN_KO.md)
