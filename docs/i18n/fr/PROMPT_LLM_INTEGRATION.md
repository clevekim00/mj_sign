# Cahier des charges initial de Gemma 2

[한국어](../ko/PROMPT_LLM_INTEGRATION.md) · [English](../en/PROMPT_LLM_INTEGRATION.md) · [日本語](../ja/PROMPT_LLM_INTEGRATION.md) · [简体中文](../zh/PROMPT_LLM_INTEGRATION.md) · **Français** · [Deutsch](../de/PROMPT_LLM_INTEGRATION.md) · [Español](../es/PROMPT_LLM_INTEGRATION.md)

[Guide utilisateur et développeur](README.md) · [SignBridge](../../../README_fr.md)

Il s’agit d’une archive. Pour la configuration actuelle, consultez le guide suivant.

[Reformulation avec MJ Hub](LLM.md)

## Kotlin · Spring Boot 3.x · Spring AI

En tant qu’architecte backend, reliez Gemma 2 sous Ollama à `ChatClient`. Utilisez `SignTranslationService` pour former des phrases coréennes naturelles à partir de mots-clés. Isolez le fournisseur pour intégrer des API externes.

```text
http://localhost:11434
["I", "rice", "eat"] → 저는 밥을 먹어요.
```

Fournissez dépendances Gradle, paramètres YAML et code Kotlin du service et du contrôleur. Expliquez chaque rôle.

[build.gradle.kts](../../../sign/backend/bridge/build.gradle.kts) · [application.yml](../../../sign/backend/bridge/src/main/resources/application.yml) · [GemmaService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/GemmaService.kt) · [SignTranslationService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/SignTranslationService.kt) · [SignController.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/controller/SignController.kt)

---

**Documents sources**
[docs/backend/PROMPT_LLM_INTEGRATION.md](../../../docs/backend/PROMPT_LLM_INTEGRATION.md)
