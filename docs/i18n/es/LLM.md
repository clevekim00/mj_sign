# Revisión del texto con MJ Hub

[한국어](../ko/LLM.md) · [English](../en/LLM.md) · [日本語](../ja/LLM.md) · [简体中文](../zh/LLM.md) · [Français](../fr/LLM.md) · [Deutsch](../de/LLM.md) · **Español**

[Guía de uso y desarrollo](README.md) · [SignBridge](../../../README_es.md)

La revisión automática se aplica al resultado final de un modelo real con un umbral de confianza predeterminado de 0,6. El vocabulario personal y el dictado no se envían automáticamente.

## Ejecutar Qwen3 en macOS

[MJ Local LLM Hub · LiteRT](https://github.com/clevekim00/mj_llm_wapper/blob/main/docs/mj-llm-runtime.md)

Prepara la compilación nativa de macOS, LiteRT y Qwen3 0.6B en el repositorio vecino `mj_llm_wapper`. Para otra ubicación, define `MJ_HUB_REPO`. Crea el paquete una vez desde la raíz.

```sh
bash scripts/bundle_local_llm_macos.sh
build/local-llm/run recommend
```

El script verifica los hashes de la biblioteca y del modelo y conserva los paquetes existentes. Cambia el destino con `SIGN_LLM_BUNDLE`. El paquete queda fuera de Git y de las aplicaciones móviles. Ambos procesos usan el mismo token.

```sh
export MJ_HUB_TOKEN="$(openssl rand -hex 32)"
export SIGN_TRANSLATION_PROVIDER=mj
export SIGN_TRANSLATION_MODEL=mj-llm/qwen3-0.6b
build/local-llm/run serve &
hub_pid=$!
(cd sign/backend/bridge && ./gradlew bootRun)
kill "$hub_pid"
```

## Proveedor y transmisión de datos

| Ajuste | Valor inicial | Opción |
| --- | --- | --- |
| SIGN_TRANSLATION_PROVIDER | ollama | mj |
| MJ_HUB_URL | http://127.0.0.1:3210 | HTTPS |
| SIGN_TRANSLATION_MODEL | mj-llm/qwen3-0.6b | llm:translator |
| SIGN_TRANSLATION_ALLOW_EXTERNAL | false (local_only) | true (external_allowed) |
| sign.translation.timeout-ms | 5000 | ms |
| sign.translation.refinement-enabled | true | false |

Guarda los tokens y las claves en el servidor. Incluso con local_only, un Hub remoto recibe el texto. Antes de activar modelos externos, comprueba el destino y solicita consentimiento.

## POST /api/v2/translate

```sh
curl -fsS http://127.0.0.1:8080/api/v2/translate \
  -H 'Content-Type: application/json' \
  -d '{"keywords":["I","eat","rice"],"locale":"en-US","sign_language":"asl"}'
```

Envía de 1 a 128 palabras clave no vacías, con un máximo de 4096 caracteres incluidos los espacios. Un elemento vacío produce HTTP 400. Consulta `translatedText`. Ante errores, respuestas vacías o cortes por longitud de MJ, se conserva la entrada. Revisa cifras y negaciones antes de la lectura.

[bundle_local_llm_macos.sh](../../../scripts/bundle_local_llm_macos.sh) · [MjLlmProvider.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/MjLlmProvider.kt) · [SignTranslationService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/SignTranslationService.kt)

[Añadir un idioma y un modelo](LANGUAGE_MODEL_GUIDE.md) · [Propuesta inicial para Gemma 2](PROMPT_LLM_INTEGRATION.md)

---

**Documentos originales**
[docs/SIGN_INPUT_GUIDE.md](../../../docs/SIGN_INPUT_GUIDE.md) · [docs/backend/PROMPT_LLM_INTEGRATION.md](../../../docs/backend/PROMPT_LLM_INTEGRATION.md)
