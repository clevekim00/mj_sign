# Generate signing motion from text or speech

[한국어](../ko/SIGN_SYNTHESIS_DESIGN.md) · **English** · [日本語](../ja/SIGN_SYNTHESIS_DESIGN.md) · [简体中文](../zh/SIGN_SYNTHESIS_DESIGN.md) · [Français](../fr/SIGN_SYNTHESIS_DESIGN.md) · [Deutsch](../de/SIGN_SYNTHESIS_DESIGN.md) · [Español](../es/SIGN_SYNTHESIS_DESIGN.md)

[User and developer guide](README.md) · [SignBridge](../../../README_en.md)

T2S and STS produce signing motion. Read aloud (TTS) speaks written text. The default mock motion is for playback tests only.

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

The transcript takes priority. Audio-only requests via `audio_b64` need an external ASR service for real transcription. The example omits the frame list.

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

Connect external services with `application-synthesis-http.properties`. Plan word order, facial expression and timing per sign language. On Flutter and web, inspect hand, pose and facial coordinates in `timestamp_ms` order.

```dart
final result = SignSynthesisResult.fromJson(responseJson);

SignOutputWidget(
  frames: result.frames,
  placeholder: 'T2S/STS motion을 기다리는 중입니다.',
)
```

[Add a language and model](LANGUAGE_MODEL_GUIDE.md) · [Run the web and app samples](SAMPLES.md) · [Write a message by signing or dictating](SIGN_INPUT_GUIDE.md)

---

**Source documents**
[docs/backend/SIGN_SYNTHESIS_DESIGN.md](../../../docs/backend/SIGN_SYNTHESIS_DESIGN.md) · [docs/backend/SIGN_SYNTHESIS_DESIGN_KO.md](../../../docs/backend/SIGN_SYNTHESIS_DESIGN_KO.md)
