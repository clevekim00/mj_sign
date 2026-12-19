# Generar movimientos de signos a partir de texto o voz

[한국어](../ko/SIGN_SYNTHESIS_DESIGN.md) · [English](../en/SIGN_SYNTHESIS_DESIGN.md) · [日本語](../ja/SIGN_SYNTHESIS_DESIGN.md) · [简体中文](../zh/SIGN_SYNTHESIS_DESIGN.md) · [Français](../fr/SIGN_SYNTHESIS_DESIGN.md) · [Deutsch](../de/SIGN_SYNTHESIS_DESIGN.md) · **Español**

[Guía de uso y desarrollo](README.md) · [SignBridge](../../../README_es.md)

T2S y STS generan movimientos. La lectura en voz alta (TTS) reproduce texto como audio. Los movimientos simulados solo sirven para probar la reproducción.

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

Se da prioridad a `transcript`. Con solo `audio_b64` se necesita un servicio ASR externo para transcribir. Se omite la lista de fotogramas en el ejemplo.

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

Conecta servicios externos con `application-synthesis-http.properties`. Adapta el orden, la expresión facial y el ritmo a cada lengua. Revisa manos, postura y cara por `timestamp_ms` en Flutter y en la web.

```dart
final result = SignSynthesisResult.fromJson(responseJson);

SignOutputWidget(
  frames: result.frames,
  placeholder: 'T2S/STS motion을 기다리는 중입니다.',
)
```

[Añadir un idioma y un modelo](LANGUAGE_MODEL_GUIDE.md) · [Ejecutar los ejemplos web y móviles](SAMPLES.md) · [Escribir mensajes con signos o dictado](SIGN_INPUT_GUIDE.md)

---

**Documentos originales**
[docs/backend/SIGN_SYNTHESIS_DESIGN.md](../../../docs/backend/SIGN_SYNTHESIS_DESIGN.md) · [docs/backend/SIGN_SYNTHESIS_DESIGN_KO.md](../../../docs/backend/SIGN_SYNTHESIS_DESIGN_KO.md)
