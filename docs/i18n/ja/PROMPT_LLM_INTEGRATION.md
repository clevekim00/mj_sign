# 初期のGemma 2開発依頼

[한국어](../ko/PROMPT_LLM_INTEGRATION.md) · [English](../en/PROMPT_LLM_INTEGRATION.md) · **日本語** · [简体中文](../zh/PROMPT_LLM_INTEGRATION.md) · [Français](../fr/PROMPT_LLM_INTEGRATION.md) · [Deutsch](../de/PROMPT_LLM_INTEGRATION.md) · [Español](../es/PROMPT_LLM_INTEGRATION.md)

[ユーザー・開発者ガイド](README.md) · [SignBridge](../../../README_ja.md)

過去の設計資料です。現在の設定は次のガイドを参照してください。

[MJ Hubによる文章の補正](LLM.md)

## Kotlin · Spring Boot 3.x · Spring AI

バックエンド設計者としてOllamaのGemma 2を `ChatClient` で接続してください。`SignTranslationService` で手話のキーワードから自然な韓国語を生成し、外部APIに交換できるインターフェースを設計してください。

```text
http://localhost:11434
["I", "rice", "eat"] → 저는 밥을 먹어요.
```

Gradle依存関係、YAML設定、サービスとコントローラーのKotlinコードと役割を示してください。

[build.gradle.kts](../../../sign/backend/bridge/build.gradle.kts) · [application.yml](../../../sign/backend/bridge/src/main/resources/application.yml) · [GemmaService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/GemmaService.kt) · [SignTranslationService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/SignTranslationService.kt) · [SignController.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/controller/SignController.kt)

---

**原文**
[docs/backend/PROMPT_LLM_INTEGRATION.md](../../../docs/backend/PROMPT_LLM_INTEGRATION.md)
