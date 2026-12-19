# 早期 Gemma 2 开发需求

[한국어](../ko/PROMPT_LLM_INTEGRATION.md) · [English](../en/PROMPT_LLM_INTEGRATION.md) · [日本語](../ja/PROMPT_LLM_INTEGRATION.md) · **简体中文** · [Français](../fr/PROMPT_LLM_INTEGRATION.md) · [Deutsch](../de/PROMPT_LLM_INTEGRATION.md) · [Español](../es/PROMPT_LLM_INTEGRATION.md)

[用户与开发者指南](README.md) · [SignBridge](../../../README_zh.md)

这是历史设计记录。当前配置请参阅下列指南。

[使用 MJ Hub 润色文本](LLM.md)

## Kotlin · Spring Boot 3.x · Spring AI

请作为后端架构师，用 `ChatClient` 接入 Ollama 的 Gemma 2。通过 `SignTranslationService` 将手语关键词转为自然的韩语句子，用独立接口支持切换外部 API。

```text
http://localhost:11434
["I", "rice", "eat"] → 저는 밥을 먹어요.
```

给出 Gradle 依赖、YAML 配置、服务与控制器的 Kotlin 代码并说明职责。

[build.gradle.kts](../../../sign/backend/bridge/build.gradle.kts) · [application.yml](../../../sign/backend/bridge/src/main/resources/application.yml) · [GemmaService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/GemmaService.kt) · [SignTranslationService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/SignTranslationService.kt) · [SignController.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/controller/SignController.kt)

---

**原始文档**
[docs/backend/PROMPT_LLM_INTEGRATION.md](../../../docs/backend/PROMPT_LLM_INTEGRATION.md)
