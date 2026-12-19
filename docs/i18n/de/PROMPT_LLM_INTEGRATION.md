# Ursprünglicher Gemma-2-Auftrag

[한국어](../ko/PROMPT_LLM_INTEGRATION.md) · [English](../en/PROMPT_LLM_INTEGRATION.md) · [日本語](../ja/PROMPT_LLM_INTEGRATION.md) · [简体中文](../zh/PROMPT_LLM_INTEGRATION.md) · [Français](../fr/PROMPT_LLM_INTEGRATION.md) · **Deutsch** · [Español](../es/PROMPT_LLM_INTEGRATION.md)

[Handbuch für Anwender und Entwickler](README.md) · [SignBridge](../../../README_de.md)

Dies ist ein historischer Entwurf. Die aktuelle Konfiguration steht im folgenden Leitfaden.

[Textkorrektur mit MJ Hub](LLM.md)

## Kotlin · Spring Boot 3.x · Spring AI

Binden Sie als Backend-Architekt Gemma 2 über Ollama mit `ChatClient` an. Erzeugen Sie mit `SignTranslationService` aus Stichwörtern natürliche koreanische Sätze. Trennen Sie den Anbieter über eine Schnittstelle für externe APIs.

```text
http://localhost:11434
["I", "rice", "eat"] → 저는 밥을 먹어요.
```

Geben Sie Gradle-Abhängigkeiten, YAML-Konfiguration sowie Kotlin-Code für Dienst und Controller mit Aufgabenbeschreibung an.

[build.gradle.kts](../../../sign/backend/bridge/build.gradle.kts) · [application.yml](../../../sign/backend/bridge/src/main/resources/application.yml) · [GemmaService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/GemmaService.kt) · [SignTranslationService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/SignTranslationService.kt) · [SignController.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/controller/SignController.kt)

---

**Originaldokumente**
[docs/backend/PROMPT_LLM_INTEGRATION.md](../../../docs/backend/PROMPT_LLM_INTEGRATION.md)
