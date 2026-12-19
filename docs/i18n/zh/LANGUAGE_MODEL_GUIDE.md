# 添加语言和模型

[한국어](../ko/LANGUAGE_MODEL_GUIDE.md) · [English](../en/LANGUAGE_MODEL_GUIDE.md) · [日本語](../ja/LANGUAGE_MODEL_GUIDE.md) · **简体中文** · [Français](../fr/LANGUAGE_MODEL_GUIDE.md) · [Deutsch](../de/LANGUAGE_MODEL_GUIDE.md) · [Español](../es/LANGUAGE_MODEL_GUIDE.md)

[用户与开发者指南](README.md) · [SignBridge](../../../README_zh.md)

`locale` 指输出文字的语言，`sign_language` 指输入的手语，`model_profile` 用于选择模型。允许用户更改地区默认值。

| 输出语言 | 手语 | locale | sign_language | model_profile |
| --- | --- | --- | --- | --- |
| 韩语 | 韩国手语 | ko-KR | ksl | sign-gemma-ko |
| 英语 | 美国手语 | en-US | asl | sign-gemma |
| 日语 | 日本手语 | ja-JP | jsl | sign-gemma-ja |
| 简体中文 | 中国手语 | zh-CN | csl | sign-gemma-zh |
| 法语 | 法国手语 | fr-FR | lsf | sign-gemma-fr |
| 德语 | 德国手语 | de-DE | dgs | sign-gemma-de |
| 西班牙语 | 西班牙手语 | es-ES | lse | sign-gemma-es |

网页版个人词库将手部动作与用户录入的单个韩国手语词进行比对。服务器的七种语言配置默认返回模拟结果。项目不含连续手语翻译所需的训练模型。

## 模型规范示例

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

## 新增路由示例（尚未注册）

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

同步更新网关映射和 Flutter、网页端默认值。在模型服务器注册配置，核对文本润色语言。保持通信格式不变。

[application.yml](../../../sign/backend/bridge/src/main/resources/application.yml) · [sign_gemma_client.dart](../../../sign/embedded/lib/src/sign_gemma_client.dart) · [input.ts](../../../sample/backend/web_app/src/services/input.ts) · [profile_registry.py](../../../sample/backend/model_server/profile_registry.py) · [SignTranslationService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/SignTranslationService.kt)

`SIGN_RECOGNITION_PROFILES` 仅列出权重支持的配置。测试不支持的请求是否被拒绝，检查准确率和 p95 延迟，保留旧模型和配置以便回滚。

[模型服务协议](MODEL_PROTOCOL.md) · [使用 MJ Hub 润色文本](LLM.md) · [运维和验证](OPERATIONS.md)

---

**原始文档**
[docs/backend/LANGUAGE_MODEL_GUIDE.md](../../../docs/backend/LANGUAGE_MODEL_GUIDE.md)
