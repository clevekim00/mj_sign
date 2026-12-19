# 텍스트·음성에서 수어 동작으로

**한국어** · [English](../en/SIGN_SYNTHESIS_DESIGN.md) · [日本語](../ja/SIGN_SYNTHESIS_DESIGN.md) · [简体中文](../zh/SIGN_SYNTHESIS_DESIGN.md) · [Français](../fr/SIGN_SYNTHESIS_DESIGN.md) · [Deutsch](../de/SIGN_SYNTHESIS_DESIGN.md) · [Español](../es/SIGN_SYNTHESIS_DESIGN.md)

[사용자·개발자 안내서](README.md) · [SignBridge](../../../README_ko.md)

T2S와 STS는 수어 동작을 생성합니다. 화면의 읽어주기(TTS)는 글을 소리로 재생합니다. 아래 기본 모의 동작은 재생 테스트용입니다.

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

`transcript`가 우선입니다. `audio_b64`만 보낼 경우 실제 전사에는 외부 ASR이 필요합니다. 응답 예시에서 프레임 목록은 생략했습니다.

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

외부 서비스는 `application-synthesis-http.properties`로 연결합니다. 수어별 계획에는 어순·표정·시간을 반영합니다. Flutter와 웹에서 `timestamp_ms` 순서대로 손·자세·얼굴 좌표를 확인합니다.

```dart
final result = SignSynthesisResult.fromJson(responseJson);

SignOutputWidget(
  frames: result.frames,
  placeholder: 'T2S/STS motion을 기다리는 중입니다.',
)
```

[언어와 모델 추가](LANGUAGE_MODEL_GUIDE.md) · [웹·앱 샘플 실행](SAMPLES.md) · [수어와 음성으로 메시지 쓰기](SIGN_INPUT_GUIDE.md)

---

**관련 원문**
[docs/backend/SIGN_SYNTHESIS_DESIGN.md](../../../docs/backend/SIGN_SYNTHESIS_DESIGN.md) · [docs/backend/SIGN_SYNTHESIS_DESIGN_KO.md](../../../docs/backend/SIGN_SYNTHESIS_DESIGN_KO.md)
