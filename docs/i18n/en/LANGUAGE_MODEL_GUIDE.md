# Add a language and model

[한국어](../ko/LANGUAGE_MODEL_GUIDE.md) · **English** · [日本語](../ja/LANGUAGE_MODEL_GUIDE.md) · [简体中文](../zh/LANGUAGE_MODEL_GUIDE.md) · [Français](../fr/LANGUAGE_MODEL_GUIDE.md) · [Deutsch](../de/LANGUAGE_MODEL_GUIDE.md) · [Español](../es/LANGUAGE_MODEL_GUIDE.md)

[User and developer guide](README.md) · [SignBridge](../../../README_en.md)

Use `locale` for the written output, `sign_language` for the signed input and `model_profile` to select a model. Let users override regional defaults.

| Written language | Sign language | locale | sign_language | model_profile |
| --- | --- | --- | --- | --- |
| Korean | Korean Sign Language | ko-KR | ksl | sign-gemma-ko |
| English | American Sign Language | en-US | asl | sign-gemma |
| Japanese | Japanese Sign Language | ja-JP | jsl | sign-gemma-ja |
| Simplified Chinese | Chinese Sign Language | zh-CN | csl | sign-gemma-zh |
| French | French Sign Language | fr-FR | lsf | sign-gemma-fr |
| German | German Sign Language | de-DE | dgs | sign-gemma-de |
| Spanish | Spanish Sign Language | es-ES | lse | sign-gemma-es |

The web vocabulary tool matches hand movements to isolated Korean Sign Language examples you register. The seven server routes return simulated responses by default. Trained models for continuous signing are not included.

## Example model specification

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

## Example of a proposed route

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

Update the bridge mappings and Flutter and web defaults together. Register the profile on the model server and check the language used for text refinement. Keep the wire format unchanged.

[application.yml](../../../sign/backend/bridge/src/main/resources/application.yml) · [sign_gemma_client.dart](../../../sign/embedded/lib/src/sign_gemma_client.dart) · [input.ts](../../../sample/backend/web_app/src/services/input.ts) · [profile_registry.py](../../../sample/backend/model_server/profile_registry.py) · [SignTranslationService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/SignTranslationService.kt)

Limit `SIGN_RECOGNITION_PROFILES` to profiles covered by the weights. Test rejection of unsupported requests, accuracy and p95 latency. Keep the previous model and settings together for rollback.

[Model server protocol](MODEL_PROTOCOL.md) · [Text refinement with MJ Hub](LLM.md) · [Operations and verification](OPERATIONS.md)

---

**Source documents**
[docs/backend/LANGUAGE_MODEL_GUIDE.md](../../../docs/backend/LANGUAGE_MODEL_GUIDE.md)
