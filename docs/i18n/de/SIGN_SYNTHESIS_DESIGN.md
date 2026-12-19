# Gebärden aus Text oder Sprache erzeugen

[한국어](../ko/SIGN_SYNTHESIS_DESIGN.md) · [English](../en/SIGN_SYNTHESIS_DESIGN.md) · [日本語](../ja/SIGN_SYNTHESIS_DESIGN.md) · [简体中文](../zh/SIGN_SYNTHESIS_DESIGN.md) · [Français](../fr/SIGN_SYNTHESIS_DESIGN.md) · **Deutsch** · [Español](../es/SIGN_SYNTHESIS_DESIGN.md)

[Handbuch für Anwender und Entwickler](README.md) · [SignBridge](../../../README_de.md)

T2S und STS erzeugen Gebärdenbewegungen. Die Vorlesefunktion (TTS) spricht Text. Die simulierten Bewegungen dienen nur zum Testen der Wiedergabe.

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

`transcript` hat Vorrang. Bei reinem `audio_b64` ist für die Transkription ein externer ASR-Dienst nötig. Die Einzelbilder fehlen im Beispiel aus Platzgründen.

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

Externe Dienste lassen sich über `application-synthesis-http.properties` anbinden. Planen Sie Reihenfolge, Mimik und Dauer je Gebärdensprache. Prüfen Sie Hand-, Körper- und Gesichtskoordinaten in Flutter und im Web nach `timestamp_ms`.

```dart
final result = SignSynthesisResult.fromJson(responseJson);

SignOutputWidget(
  frames: result.frames,
  placeholder: 'T2S/STS motion을 기다리는 중입니다.',
)
```

[Sprache und Modell hinzufügen](LANGUAGE_MODEL_GUIDE.md) · [Web- und App-Beispiele ausführen](SAMPLES.md) · [Nachrichten mit Gebärden oder Diktat schreiben](SIGN_INPUT_GUIDE.md)

---

**Originaldokumente**
[docs/backend/SIGN_SYNTHESIS_DESIGN.md](../../../docs/backend/SIGN_SYNTHESIS_DESIGN.md) · [docs/backend/SIGN_SYNTHESIS_DESIGN_KO.md](../../../docs/backend/SIGN_SYNTHESIS_DESIGN_KO.md)
