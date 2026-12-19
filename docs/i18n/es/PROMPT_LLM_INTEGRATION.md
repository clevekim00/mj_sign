# Propuesta inicial para Gemma 2

[한국어](../ko/PROMPT_LLM_INTEGRATION.md) · [English](../en/PROMPT_LLM_INTEGRATION.md) · [日本語](../ja/PROMPT_LLM_INTEGRATION.md) · [简体中文](../zh/PROMPT_LLM_INTEGRATION.md) · [Français](../fr/PROMPT_LLM_INTEGRATION.md) · [Deutsch](../de/PROMPT_LLM_INTEGRATION.md) · **Español**

[Guía de uso y desarrollo](README.md) · [SignBridge](../../../README_es.md)

Documento histórico. Consulta la guía siguiente para la configuración actual.

[Revisión del texto con MJ Hub](LLM.md)

## Kotlin · Spring Boot 3.x · Spring AI

Como responsable del backend, conecta Gemma 2 en Ollama con `ChatClient`. Usa `SignTranslationService` para convertir palabras clave en frases naturales en coreano. Define una interfaz para intercambiar proveedores y API externas.

```text
http://localhost:11434
["I", "rice", "eat"] → 저는 밥을 먹어요.
```

Incluye dependencias de Gradle, configuración YAML y código Kotlin del servicio y controlador. Explica sus funciones.

[build.gradle.kts](../../../sign/backend/bridge/build.gradle.kts) · [application.yml](../../../sign/backend/bridge/src/main/resources/application.yml) · [GemmaService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/GemmaService.kt) · [SignTranslationService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/SignTranslationService.kt) · [SignController.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/controller/SignController.kt)

---

**Documentos originales**
[docs/backend/PROMPT_LLM_INTEGRATION.md](../../../docs/backend/PROMPT_LLM_INTEGRATION.md)
