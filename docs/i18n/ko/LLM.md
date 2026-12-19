# MJ Hub와 문장 보정

**한국어** · [English](../en/LLM.md) · [日本語](../ja/LLM.md) · [简体中文](../zh/LLM.md) · [Français](../fr/LLM.md) · [Deutsch](../de/LLM.md) · [Español](../es/LLM.md)

[사용자·개발자 안내서](README.md) · [SignBridge](../../../README_ko.md)

인식 모델이 만든 문장을 다듬습니다. 자동 보정은 실제 모델의 최종 결과 중 기본 신뢰도 0.6 이상인 경우에 적용합니다. 개인 단어장과 받아쓰기는 자동 전송하지 않습니다.

## macOS에서 Qwen3 실행

[MJ Local LLM Hub · LiteRT](https://github.com/clevekim00/mj_llm_wapper/blob/main/docs/mj-llm-runtime.md)

인접한 `mj_llm_wapper` 저장소에 macOS 네이티브 빌드, LiteRT와 Qwen3 0.6B를 준비합니다. 위치가 다르면 `MJ_HUB_REPO`를 설정하세요. 저장소 루트에서 처음 한 번 번들을 만듭니다.

```sh
bash scripts/bundle_local_llm_macos.sh
build/local-llm/run recommend
```

라이브러리와 모델의 해시를 검사합니다. 기존 번들은 보존되며 다른 위치는 `SIGN_LLM_BUNDLE`로 지정합니다. 이 빌드는 Git이나 모바일 앱에 포함되지 않습니다. 두 프로세스에서 같은 토큰을 사용하세요.

```sh
export MJ_HUB_TOKEN="$(openssl rand -hex 32)"
export SIGN_TRANSLATION_PROVIDER=mj
export SIGN_TRANSLATION_MODEL=mj-llm/qwen3-0.6b
build/local-llm/run serve &
hub_pid=$!
(cd sign/backend/bridge && ./gradlew bootRun)
kill "$hub_pid"
```

## 공급자와 전송 정책

| 설정 | 기본값 | 선택값 |
| --- | --- | --- |
| SIGN_TRANSLATION_PROVIDER | ollama | mj |
| MJ_HUB_URL | http://127.0.0.1:3210 | HTTPS |
| SIGN_TRANSLATION_MODEL | mj-llm/qwen3-0.6b | llm:translator |
| SIGN_TRANSLATION_ALLOW_EXTERNAL | false (local_only) | true (external_allowed) |
| sign.translation.timeout-ms | 5000 | ms |
| sign.translation.refinement-enabled | true | false |

토큰과 공급자 키는 서버에만 둡니다. 원격 허브를 지정하면 local_only에서도 그 허브까지 텍스트가 전송됩니다. 외부 모델을 허용하기 전에 전송 범위와 동의를 확인하세요.

## POST /api/v2/translate

```sh
curl -fsS http://127.0.0.1:8080/api/v2/translate \
  -H 'Content-Type: application/json' \
  -d '{"keywords":["I","eat","rice"],"locale":"en-US","sign_language":"asl"}'
```

1`128개 키워드를 공백으로 이은 길이는 4096자 이하여야 합니다. 빈 항목은 HTTP 400입니다. 응답은 `translatedText`로 확인합니다. 공급자 오류·빈 응답·길이 제한으로 잘린 MJ 응답에는 원문을 유지합니다. 낭독 전에 부정과 숫자를 확인하세요.

[bundle_local_llm_macos.sh](../../../scripts/bundle_local_llm_macos.sh) · [MjLlmProvider.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/MjLlmProvider.kt) · [SignTranslationService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/SignTranslationService.kt)

[언어와 모델 추가](LANGUAGE_MODEL_GUIDE.md) · [초기 Gemma 2 개발 요청서](PROMPT_LLM_INTEGRATION.md)

---

**관련 원문**
[docs/SIGN_INPUT_GUIDE.md](../../../docs/SIGN_INPUT_GUIDE.md) · [docs/backend/PROMPT_LLM_INTEGRATION.md](../../../docs/backend/PROMPT_LLM_INTEGRATION.md)
