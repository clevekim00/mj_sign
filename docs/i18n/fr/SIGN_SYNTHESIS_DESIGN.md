# Générer des gestes à partir de texte ou de parole

[한국어](../ko/SIGN_SYNTHESIS_DESIGN.md) · [English](../en/SIGN_SYNTHESIS_DESIGN.md) · [日本語](../ja/SIGN_SYNTHESIS_DESIGN.md) · [简体中文](../zh/SIGN_SYNTHESIS_DESIGN.md) · **Français** · [Deutsch](../de/SIGN_SYNTHESIS_DESIGN.md) · [Español](../es/SIGN_SYNTHESIS_DESIGN.md)

[Guide utilisateur et développeur](README.md) · [SignBridge](../../../README_fr.md)

T2S et STS génèrent des gestes. La lecture vocale (TTS) prononce le texte. Les mouvements simulés servent uniquement à tester la lecture.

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

`transcript` est prioritaire. Avec `audio_b64` seul, un service ASR externe doit transcrire le son. La liste des trames est omise dans cet exemple.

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

Configurez les services externes via `application-synthesis-http.properties`. Adaptez l’ordre des signes, les expressions et le rythme à la langue. Vérifiez les coordonnées des mains, du corps et du visage par `timestamp_ms` sur Flutter et le web.

```dart
final result = SignSynthesisResult.fromJson(responseJson);

SignOutputWidget(
  frames: result.frames,
  placeholder: 'T2S/STS motion을 기다리는 중입니다.',
)
```

[Ajouter une langue et un modèle](LANGUAGE_MODEL_GUIDE.md) · [Exécuter les exemples web et mobiles](SAMPLES.md) · [Écrire un message en signant ou en dictant](SIGN_INPUT_GUIDE.md)

---

**Documents sources**
[docs/backend/SIGN_SYNTHESIS_DESIGN.md](../../../docs/backend/SIGN_SYNTHESIS_DESIGN.md) · [docs/backend/SIGN_SYNTHESIS_DESIGN_KO.md](../../../docs/backend/SIGN_SYNTHESIS_DESIGN_KO.md)
