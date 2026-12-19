# 초기 Gemma 2 개발 요청서

**한국어** · [English](../en/PROMPT_LLM_INTEGRATION.md) · [日本語](../ja/PROMPT_LLM_INTEGRATION.md) · [简体中文](../zh/PROMPT_LLM_INTEGRATION.md) · [Français](../fr/PROMPT_LLM_INTEGRATION.md) · [Deutsch](../de/PROMPT_LLM_INTEGRATION.md) · [Español](../es/PROMPT_LLM_INTEGRATION.md)

[사용자·개발자 안내서](README.md) · [SignBridge](../../../README_ko.md)

이전 설계 기록입니다. 현재 설정은 다음 안내서를 참고하세요.

[MJ Hub와 문장 보정](LLM.md)

## Kotlin · Spring Boot 3.x · Spring AI

백엔드 설계자로서 Ollama의 Gemma 2를 `ChatClient`와 연결하세요. `SignTranslationService`에서 수어 키워드를 자연스러운 한국어 문장으로 바꾸고 외부 API도 교체할 수 있도록 인터페이스를 분리하세요.

```text
http://localhost:11434
["I", "rice", "eat"] → 저는 밥을 먹어요.
```

Gradle 의존성, YAML 설정, 서비스·컨트롤러의 Kotlin 코드와 각 역할을 제시하세요.

[build.gradle.kts](../../../sign/backend/bridge/build.gradle.kts) · [application.yml](../../../sign/backend/bridge/src/main/resources/application.yml) · [GemmaService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/GemmaService.kt) · [SignTranslationService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/SignTranslationService.kt) · [SignController.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/controller/SignController.kt)

---

**관련 원문**
[docs/backend/PROMPT_LLM_INTEGRATION.md](../../../docs/backend/PROMPT_LLM_INTEGRATION.md)
