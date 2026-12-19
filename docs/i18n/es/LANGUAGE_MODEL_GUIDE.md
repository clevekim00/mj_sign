# Añadir un idioma y un modelo

[한국어](../ko/LANGUAGE_MODEL_GUIDE.md) · [English](../en/LANGUAGE_MODEL_GUIDE.md) · [日本語](../ja/LANGUAGE_MODEL_GUIDE.md) · [简体中文](../zh/LANGUAGE_MODEL_GUIDE.md) · [Français](../fr/LANGUAGE_MODEL_GUIDE.md) · [Deutsch](../de/LANGUAGE_MODEL_GUIDE.md) · **Español**

[Guía de uso y desarrollo](README.md) · [SignBridge](../../../README_es.md)

`locale` indica el idioma escrito, `sign_language` la lengua de signos de entrada y `model_profile` el modelo. Permite cambiar los valores regionales.

| Lengua escrita | Lengua de signos | locale | sign_language | model_profile |
| --- | --- | --- | --- | --- |
| Coreano | Lengua de signos coreana | ko-KR | ksl | sign-gemma-ko |
| Inglés | Lengua de signos americana | en-US | asl | sign-gemma |
| Japonés | Lengua de signos japonesa | ja-JP | jsl | sign-gemma-ja |
| Chino simplificado | Lengua de signos china | zh-CN | csl | sign-gemma-zh |
| Francés | Lengua de signos francesa | fr-FR | lsf | sign-gemma-fr |
| Alemán | Lengua de signos alemana | de-DE | dgs | sign-gemma-de |
| Español | Lengua de signos española | es-ES | lse | sign-gemma-es |

El vocabulario personal de la web compara movimientos con signos aislados de la lengua de signos coreana que tú registras. Los siete perfiles del servidor devuelven respuestas simuladas por defecto. El proyecto no incluye modelos entrenados para traducir conversaciones continuas.

## Ejemplo de ficha del modelo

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

## Ejemplo de ruta propuesta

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

Actualiza las asignaciones del puente y los valores de Flutter y la web. Registra el perfil en el servidor y verifica el idioma de revisión sin cambiar el protocolo.

[application.yml](../../../sign/backend/bridge/src/main/resources/application.yml) · [sign_gemma_client.dart](../../../sign/embedded/lib/src/sign_gemma_client.dart) · [input.ts](../../../sample/backend/web_app/src/services/input.ts) · [profile_registry.py](../../../sample/backend/model_server/profile_registry.py) · [SignTranslationService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/SignTranslationService.kt)

Limita `SIGN_RECOGNITION_PROFILES` a los perfiles compatibles con los pesos. Comprueba el rechazo de perfiles incompatibles, la precisión y la latencia p95. Guarda el modelo anterior junto con su configuración.

[Protocolo del servidor de modelos](MODEL_PROTOCOL.md) · [Revisión del texto con MJ Hub](LLM.md) · [Operación y verificación](OPERATIONS.md)

---

**Documentos originales**
[docs/backend/LANGUAGE_MODEL_GUIDE.md](../../../docs/backend/LANGUAGE_MODEL_GUIDE.md)
