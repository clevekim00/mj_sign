# テキスト・音声から手話動作を生成

[한국어](../ko/SIGN_SYNTHESIS_DESIGN.md) · [English](../en/SIGN_SYNTHESIS_DESIGN.md) · **日本語** · [简体中文](../zh/SIGN_SYNTHESIS_DESIGN.md) · [Français](../fr/SIGN_SYNTHESIS_DESIGN.md) · [Deutsch](../de/SIGN_SYNTHESIS_DESIGN.md) · [Español](../es/SIGN_SYNTHESIS_DESIGN.md)

[ユーザー・開発者ガイド](README.md) · [SignBridge](../../../README_ja.md)

T2SとSTSは手話の動きを生成し、読み上げ（TTS）は文章を音声にします。既定の模擬動作は再生テスト用です。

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

`transcript` を優先します。`audio_b64` だけの場合、実際の文字起こしには外部ASRが必要です。応答例のフレーム一覧は省略しています。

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

外部サービスは `application-synthesis-http.properties` で設定します。手話別に語順・表情・時間を計画し、Flutterとウェブで手・姿勢・顔の座標を `timestamp_ms` 順に確認します。

```dart
final result = SignSynthesisResult.fromJson(responseJson);

SignOutputWidget(
  frames: result.frames,
  placeholder: 'T2S/STS motion을 기다리는 중입니다.',
)
```

[言語とモデルの追加](LANGUAGE_MODEL_GUIDE.md) · [ウェブとアプリのサンプル実行](SAMPLES.md) · [手話や音声でメッセージを書く](SIGN_INPUT_GUIDE.md)

---

**原文**
[docs/backend/SIGN_SYNTHESIS_DESIGN.md](../../../docs/backend/SIGN_SYNTHESIS_DESIGN.md) · [docs/backend/SIGN_SYNTHESIS_DESIGN_KO.md](../../../docs/backend/SIGN_SYNTHESIS_DESIGN_KO.md)
