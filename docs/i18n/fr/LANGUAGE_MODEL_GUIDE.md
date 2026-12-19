# Ajouter une langue et un modèle

[한국어](../ko/LANGUAGE_MODEL_GUIDE.md) · [English](../en/LANGUAGE_MODEL_GUIDE.md) · [日本語](../ja/LANGUAGE_MODEL_GUIDE.md) · [简体中文](../zh/LANGUAGE_MODEL_GUIDE.md) · **Français** · [Deutsch](../de/LANGUAGE_MODEL_GUIDE.md) · [Español](../es/LANGUAGE_MODEL_GUIDE.md)

[Guide utilisateur et développeur](README.md) · [SignBridge](../../../README_fr.md)

`locale` désigne la langue écrite, `sign_language` la langue signée et `model_profile` le modèle à utiliser. Laissez les utilisateurs modifier les valeurs régionales.

| Langue écrite | Langue des signes | locale | sign_language | model_profile |
| --- | --- | --- | --- | --- |
| Coréen | Langue des signes coréenne | ko-KR | ksl | sign-gemma-ko |
| Anglais | Langue des signes américaine | en-US | asl | sign-gemma |
| Japonais | Langue des signes japonaise | ja-JP | jsl | sign-gemma-ja |
| Chinois simplifié | Langue des signes chinoise | zh-CN | csl | sign-gemma-zh |
| Français | Langue des signes française | fr-FR | lsf | sign-gemma-fr |
| Allemand | Langue des signes allemande | de-DE | dgs | sign-gemma-de |
| Espagnol | Langue des signes espagnole | es-ES | lse | sign-gemma-es |

Le lexique personnel de la version web compare les mouvements des mains à des signes isolés de la langue des signes coréenne que vous enregistrez. Les sept profils du serveur renvoient des réponses simulées par défaut. Aucun modèle entraîné pour la traduction en continu n’est fourni.

## Exemple de fiche modèle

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

## Exemple de routage proposé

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

Alignez la configuration de la passerelle et les valeurs Flutter et web. Enregistrez le profil sur le serveur et vérifiez la langue de reformulation. Conservez le format des messages.

[application.yml](../../../sign/backend/bridge/src/main/resources/application.yml) · [sign_gemma_client.dart](../../../sign/embedded/lib/src/sign_gemma_client.dart) · [input.ts](../../../sample/backend/web_app/src/services/input.ts) · [profile_registry.py](../../../sample/backend/model_server/profile_registry.py) · [SignTranslationService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/SignTranslationService.kt)

Limitez `SIGN_RECOGNITION_PROFILES` aux profils couverts par les poids. Vérifiez le rejet des requêtes incompatibles, la précision et la latence p95. Conservez aussi la version précédente et ses paramètres.

[Protocole du serveur de modèles](MODEL_PROTOCOL.md) · [Reformulation avec MJ Hub](LLM.md) · [Exploitation et vérification](OPERATIONS.md)

---

**Documents sources**
[docs/backend/LANGUAGE_MODEL_GUIDE.md](../../../docs/backend/LANGUAGE_MODEL_GUIDE.md)
