# 使用 MJ Hub 润色文本

[한국어](../ko/LLM.md) · [English](../en/LLM.md) · [日本語](../ja/LLM.md) · **简体中文** · [Français](../fr/LLM.md) · [Deutsch](../de/LLM.md) · [Español](../es/LLM.md)

[用户与开发者指南](README.md) · [SignBridge](../../../README_zh.md)

润色识别器输出的文本。自动润色只处理真实模型的最终结果，默认最低置信度为 0.6。个人词库和听写内容不会自动转发。

## 在 macOS 上运行 Qwen3

[MJ Local LLM Hub · LiteRT](https://github.com/clevekim00/mj_llm_wapper/blob/main/docs/mj-llm-runtime.md)

在相邻的 `mj_llm_wapper` 仓库中准备 macOS 原生构建、LiteRT 和 Qwen3 0.6B。其他路径请设置 `MJ_HUB_REPO`。首次在本仓库根目录打包。

```sh
bash scripts/bundle_local_llm_macos.sh
build/local-llm/run recommend
```

脚本校验库和模型的哈希值并保留已有包。可用 `SIGN_LLM_BUNDLE` 更改输出位置。该包不进入 Git 或移动应用。两个进程使用同一令牌。

```sh
export MJ_HUB_TOKEN="$(openssl rand -hex 32)"
export SIGN_TRANSLATION_PROVIDER=mj
export SIGN_TRANSLATION_MODEL=mj-llm/qwen3-0.6b
build/local-llm/run serve &
hub_pid=$!
(cd sign/backend/bridge && ./gradlew bootRun)
kill "$hub_pid"
```

## 服务提供方与传输策略

| 设置 | 默认值 | 可选值 |
| --- | --- | --- |
| SIGN_TRANSLATION_PROVIDER | ollama | mj |
| MJ_HUB_URL | http://127.0.0.1:3210 | HTTPS |
| SIGN_TRANSLATION_MODEL | mj-llm/qwen3-0.6b | llm:translator |
| SIGN_TRANSLATION_ALLOW_EXTERNAL | false (local_only) | true (external_allowed) |
| sign.translation.timeout-ms | 5000 | ms |
| sign.translation.refinement-enabled | true | false |

令牌和供应商密钥只保存在服务器端。即使设置 local_only，远程 Hub 仍会收到文本。启用外部模型前请确认发送范围并获得同意。

## POST /api/v2/translate

```sh
curl -fsS http://127.0.0.1:8080/api/v2/translate \
  -H 'Content-Type: application/json' \
  -d '{"keywords":["I","eat","rice"],"locale":"en-US","sign_language":"asl"}'
```

传入 1～128 个非空关键词，含连接空格共不超过 4096 个字符。空项返回 HTTP 400。读取 `translatedText`。服务异常、空响应或 MJ 因长度截断时保留原文。朗读前检查数字和否定词。

[bundle_local_llm_macos.sh](../../../scripts/bundle_local_llm_macos.sh) · [MjLlmProvider.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/MjLlmProvider.kt) · [SignTranslationService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/SignTranslationService.kt)

[添加语言和模型](LANGUAGE_MODEL_GUIDE.md) · [早期 Gemma 2 开发需求](PROMPT_LLM_INTEGRATION.md)

---

**原始文档**
[docs/SIGN_INPUT_GUIDE.md](../../../docs/SIGN_INPUT_GUIDE.md) · [docs/backend/PROMPT_LLM_INTEGRATION.md](../../../docs/backend/PROMPT_LLM_INTEGRATION.md)
