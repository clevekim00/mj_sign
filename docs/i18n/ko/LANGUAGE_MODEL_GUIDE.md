# 언어와 모델 추가

**한국어** · [English](../en/LANGUAGE_MODEL_GUIDE.md) · [日本語](../ja/LANGUAGE_MODEL_GUIDE.md) · [简体中文](../zh/LANGUAGE_MODEL_GUIDE.md) · [Français](../fr/LANGUAGE_MODEL_GUIDE.md) · [Deutsch](../de/LANGUAGE_MODEL_GUIDE.md) · [Español](../es/LANGUAGE_MODEL_GUIDE.md)

[사용자·개발자 안내서](README.md) · [SignBridge](../../../README_ko.md)

`locale`은 출력할 글의 언어, `sign_language`는 입력 수어, `model_profile`은 모델 선택 키입니다. 지역 설정에서 추정한 기본값을 사용자가 직접 바꿀 수 있게 합니다.

| 출력 언어 | 수어 | locale | sign_language | model_profile |
| --- | --- | --- | --- | --- |
| 한국어 | 한국수어 | ko-KR | ksl | sign-gemma-ko |
| 영어 | 미국수어 | en-US | asl | sign-gemma |
| 일본어 | 일본수어 | ja-JP | jsl | sign-gemma-ja |
| 중국어 간체 | 중국수어 | zh-CN | csl | sign-gemma-zh |
| 프랑스어 | 프랑스수어 | fr-FR | lsf | sign-gemma-fr |
| 독일어 | 독일수어 | de-DE | dgs | sign-gemma-de |
| 스페인어 | 스페인수어 | es-ES | lse | sign-gemma-es |

웹 개인 단어장은 직접 등록한 한국수어 단어의 손동작을 비교합니다. 서버의 7개 언어 경로는 기본적으로 모의 응답을 반환합니다. 연속 수어 통역에 필요한 학습 모델은 포함되어 있지 않습니다.

## 모델 명세 예시

```yaml
model_profile: sign-gemma
model_family: sign-gemma
model_version: sign-gemma-asl-v1
sign_language: asl
locale: en-US
output_language: en
output_mode: sentence
input_schema: mj.sign.ClientStreamChunk
input_schema_version: v1
protocol_version: signbridge-model-v1
transport: protobuf-b64
min_frames: 8
max_frames: 24
recommended_fps: 8-12
supports_partial: false
supports_final: true
```

## 새 경로 추가 예시 · 미등록

```text
locale: pt-BR
locale language key: pt
sign_language: libras
model_profile: sign-gemma-pt-br
output_language: Portuguese
```

```yaml
sign:
  language:
    sign-language-by-locale-language:
      pt: libras
    model-profile-by-sign-language:
      libras: sign-gemma-pt-br
```

브리지 설정과 Flutter·웹의 기본값을 함께 바꿉니다. 모델 서버에 프로필을 등록하고 문장 보정 언어도 확인합니다. 기존 통신 규약은 유지합니다.

[application.yml](../../../sign/backend/bridge/src/main/resources/application.yml) · [sign_gemma_client.dart](../../../sign/embedded/lib/src/sign_gemma_client.dart) · [input.ts](../../../sample/backend/web_app/src/services/input.ts) · [profile_registry.py](../../../sample/backend/model_server/profile_registry.py) · [SignTranslationService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/SignTranslationService.kt)

실제 가중치가 지원하는 프로필만 `SIGN_RECOGNITION_PROFILES`에 넣습니다. 지원하지 않는 요청의 거부, 정확도, p95 지연을 확인하고 이전 모델과 설정을 함께 보관합니다.

[모델 서버 통신 규약](MODEL_PROTOCOL.md) · [MJ Hub와 문장 보정](LLM.md) · [운영과 검증](OPERATIONS.md)

---

**관련 원문**
[docs/backend/LANGUAGE_MODEL_GUIDE.md](../../../docs/backend/LANGUAGE_MODEL_GUIDE.md)
