# Text refinement with MJ Hub

[한국어](../ko/LLM.md) · **English** · [日本語](../ja/LLM.md) · [简体中文](../zh/LLM.md) · [Français](../fr/LLM.md) · [Deutsch](../de/LLM.md) · [Español](../es/LLM.md)

[User and developer guide](README.md) · [SignBridge](../../../README_en.md)

Refine text produced by the recognizer. Automatic refinement requires a final result from a real model with a default minimum confidence of 0.6. Personal vocabulary and dictation are not forwarded automatically.

## Run Qwen3 on macOS

[MJ Local LLM Hub · LiteRT](https://github.com/clevekim00/mj_llm_wapper/blob/main/docs/mj-llm-runtime.md)

Prepare the native macOS build, LiteRT and Qwen3 0.6B in the adjacent `mj_llm_wapper` checkout. Set `MJ_HUB_REPO` for another location. Create the bundle once from this repository’s root.

```sh
bash scripts/bundle_local_llm_macos.sh
build/local-llm/run recommend
```

The script checks library and model hashes and preserves existing bundles. Use `SIGN_LLM_BUNDLE` for a different destination. This build stays outside Git and mobile apps. Run both processes with the same token.

```sh
export MJ_HUB_TOKEN="$(openssl rand -hex 32)"
export SIGN_TRANSLATION_PROVIDER=mj
export SIGN_TRANSLATION_MODEL=mj-llm/qwen3-0.6b
build/local-llm/run serve &
hub_pid=$!
(cd sign/backend/bridge && ./gradlew bootRun)
kill "$hub_pid"
```

## Provider and data policy

| Setting | Default | Option |
| --- | --- | --- |
| SIGN_TRANSLATION_PROVIDER | ollama | mj |
| MJ_HUB_URL | http://127.0.0.1:3210 | HTTPS |
| SIGN_TRANSLATION_MODEL | mj-llm/qwen3-0.6b | llm:translator |
| SIGN_TRANSLATION_ALLOW_EXTERNAL | false (local_only) | true (external_allowed) |
| sign.translation.timeout-ms | 5000 | ms |
| sign.translation.refinement-enabled | true | false |

Keep tokens and provider keys on the server. Even with local_only, a remote hub receives the text. Check the destination and obtain consent before enabling external models.

## POST /api/v2/translate

```sh
curl -fsS http://127.0.0.1:8080/api/v2/translate \
  -H 'Content-Type: application/json' \
  -d '{"keywords":["I","eat","rice"],"locale":"en-US","sign_language":"asl"}'
```

Supply 1–128 nonempty keywords, at most 4096 characters including joining spaces. Empty items return HTTP 400. Read `translatedText`. Provider errors, empty replies or MJ length truncation preserve the input. Check numbers and negation before playback.

[bundle_local_llm_macos.sh](../../../scripts/bundle_local_llm_macos.sh) · [MjLlmProvider.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/MjLlmProvider.kt) · [SignTranslationService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/SignTranslationService.kt)

[Add a language and model](LANGUAGE_MODEL_GUIDE.md) · [Original Gemma 2 integration brief](PROMPT_LLM_INTEGRATION.md)

---

**Source documents**
[docs/SIGN_INPUT_GUIDE.md](../../../docs/SIGN_INPUT_GUIDE.md) · [docs/backend/PROMPT_LLM_INTEGRATION.md](../../../docs/backend/PROMPT_LLM_INTEGRATION.md)
