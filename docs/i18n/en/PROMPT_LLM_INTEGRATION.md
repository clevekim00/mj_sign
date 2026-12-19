# Original Gemma 2 integration brief

[한국어](../ko/PROMPT_LLM_INTEGRATION.md) · **English** · [日本語](../ja/PROMPT_LLM_INTEGRATION.md) · [简体中文](../zh/PROMPT_LLM_INTEGRATION.md) · [Français](../fr/PROMPT_LLM_INTEGRATION.md) · [Deutsch](../de/PROMPT_LLM_INTEGRATION.md) · [Español](../es/PROMPT_LLM_INTEGRATION.md)

[User and developer guide](README.md) · [SignBridge](../../../README_en.md)

This is an archived brief. For current settings see the following guide.

[Text refinement with MJ Hub](LLM.md)

## Kotlin · Spring Boot 3.x · Spring AI

As a backend architect, connect Gemma 2 on Ollama through `ChatClient`. Use `SignTranslationService` to turn sign keywords into natural Korean. Isolate the provider behind an interface to allow external APIs.

```text
http://localhost:11434
["I", "rice", "eat"] → 저는 밥을 먹어요.
```

Supply Gradle dependencies, YAML settings and Kotlin service and controller code. Explain each role.

[build.gradle.kts](../../../sign/backend/bridge/build.gradle.kts) · [application.yml](../../../sign/backend/bridge/src/main/resources/application.yml) · [GemmaService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/GemmaService.kt) · [SignTranslationService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/SignTranslationService.kt) · [SignController.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/controller/SignController.kt)

---

**Source documents**
[docs/backend/PROMPT_LLM_INTEGRATION.md](../../../docs/backend/PROMPT_LLM_INTEGRATION.md)
