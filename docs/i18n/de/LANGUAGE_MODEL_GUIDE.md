# Sprache und Modell hinzufügen

[한국어](../ko/LANGUAGE_MODEL_GUIDE.md) · [English](../en/LANGUAGE_MODEL_GUIDE.md) · [日本語](../ja/LANGUAGE_MODEL_GUIDE.md) · [简体中文](../zh/LANGUAGE_MODEL_GUIDE.md) · [Français](../fr/LANGUAGE_MODEL_GUIDE.md) · **Deutsch** · [Español](../es/LANGUAGE_MODEL_GUIDE.md)

[Handbuch für Anwender und Entwickler](README.md) · [SignBridge](../../../README_de.md)

`locale` bestimmt die Schriftsprache, `sign_language` die Gebärdensprache und `model_profile` das Modell. Regionale Vorgaben sollten sich ändern lassen.

| Schriftsprache | Gebärdensprache | locale | sign_language | model_profile |
| --- | --- | --- | --- | --- |
| Koreanisch | Koreanische Gebärdensprache | ko-KR | ksl | sign-gemma-ko |
| Englisch | Amerikanische Gebärdensprache | en-US | asl | sign-gemma |
| Japanisch | Japanische Gebärdensprache | ja-JP | jsl | sign-gemma-ja |
| Chinesisch (vereinfacht) | Chinesische Gebärdensprache | zh-CN | csl | sign-gemma-zh |
| Französisch | Französische Gebärdensprache | fr-FR | lsf | sign-gemma-fr |
| Deutsch | Deutsche Gebärdensprache | de-DE | dgs | sign-gemma-de |
| Spanisch | Spanische Gebärdensprache | es-ES | lse | sign-gemma-es |

Das persönliche Wörterbuch im Web vergleicht Handbewegungen mit selbst erfassten Einzelgebärden der Koreanischen Gebärdensprache. Die sieben Serverprofile liefern standardmäßig simulierte Antworten. Trainierte Modelle für fortlaufendes Gebärden sind nicht enthalten.

## Beispiel für eine Modellspezifikation

```yaml
model_profile: sign-gemma
model_family: sign-gemma
model_version: sign-gemma-asl-v1
sign_language: asl
locale: en-US
output_language: en
output_mode: sentence
input_schema: mj.sign.ClientStreamChunk
input_schema_version: v1
protocol_version: signbridge-model-v1
transport: protobuf-b64
min_frames: 8
max_frames: 24
recommended_fps: 8-12
supports_partial: false
supports_final: true
```

## Beispiel für eine geplante Zuordnung

```text
locale: pt-BR
locale language key: pt
sign_language: libras
model_profile: sign-gemma-pt-br
output_language: Portuguese
```

```yaml
sign:
  language:
    sign-language-by-locale-language:
      pt: libras
    model-profile-by-sign-language:
      libras: sign-gemma-pt-br
```

Passen Sie Bridge, Flutter und Web gemeinsam an. Registrieren Sie das Profil auf dem Modellserver und prüfen Sie die Sprache der Textkorrektur. Das Nachrichtenformat bleibt gleich.

[application.yml](../../../sign/backend/bridge/src/main/resources/application.yml) · [sign_gemma_client.dart](../../../sign/embedded/lib/src/sign_gemma_client.dart) · [input.ts](../../../sample/backend/web_app/src/services/input.ts) · [profile_registry.py](../../../sample/backend/model_server/profile_registry.py) · [SignTranslationService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/SignTranslationService.kt)

Begrenzen Sie `SIGN_RECOGNITION_PROFILES` auf die von den Gewichten unterstützten Profile. Prüfen Sie Ablehnung fremder Profile, Genauigkeit und p95-Latenz. Bewahren Sie das vorige Modell samt Konfiguration auf.

[Protokoll des Modellservers](MODEL_PROTOCOL.md) · [Textkorrektur mit MJ Hub](LLM.md) · [Betrieb und Prüfung](OPERATIONS.md)

---

**Originaldokumente**
[docs/backend/LANGUAGE_MODEL_GUIDE.md](../../../docs/backend/LANGUAGE_MODEL_GUIDE.md)
