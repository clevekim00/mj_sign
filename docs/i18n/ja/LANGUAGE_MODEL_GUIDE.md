# 言語とモデルの追加

[한국어](../ko/LANGUAGE_MODEL_GUIDE.md) · [English](../en/LANGUAGE_MODEL_GUIDE.md) · **日本語** · [简体中文](../zh/LANGUAGE_MODEL_GUIDE.md) · [Français](../fr/LANGUAGE_MODEL_GUIDE.md) · [Deutsch](../de/LANGUAGE_MODEL_GUIDE.md) · [Español](../es/LANGUAGE_MODEL_GUIDE.md)

[ユーザー・開発者ガイド](README.md) · [SignBridge](../../../README_ja.md)

`locale` は出力文の言語、`sign_language` は入力の手話、`model_profile` はモデル選択キーです。地域設定から推定した値は変更できるようにします。

| 出力言語 | 手話 | locale | sign_language | model_profile |
| --- | --- | --- | --- | --- |
| 韓国語 | 韓国手話 | ko-KR | ksl | sign-gemma-ko |
| 英語 | アメリカ手話 | en-US | asl | sign-gemma |
| 日本語 | 日本手話 | ja-JP | jsl | sign-gemma-ja |
| 中国語（簡体字） | 中国手話 | zh-CN | csl | sign-gemma-zh |
| フランス語 | フランス手話 | fr-FR | lsf | sign-gemma-fr |
| ドイツ語 | ドイツ手話 | de-DE | dgs | sign-gemma-de |
| スペイン語 | スペイン手話 | es-ES | lse | sign-gemma-es |

ウェブ版の個人用単語帳は、自分で登録した韓国手話の単語と手の動きを照合します。サーバーの7言語の経路は初期設定で模擬応答を返します。連続した手話を通訳する学習済みモデルは同梱していません。

## モデル仕様の例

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

## 未登録の経路を追加する例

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

ブリッジの設定とFlutter・ウェブの既定値を合わせます。モデルサーバーに登録し、文章補正の言語も確認します。通信形式は維持します。

[application.yml](../../../sign/backend/bridge/src/main/resources/application.yml) · [sign_gemma_client.dart](../../../sign/embedded/lib/src/sign_gemma_client.dart) · [input.ts](../../../sample/backend/web_app/src/services/input.ts) · [profile_registry.py](../../../sample/backend/model_server/profile_registry.py) · [SignTranslationService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/SignTranslationService.kt)

`SIGN_RECOGNITION_PROFILES` は重みが対応する範囲に限定します。未対応時の拒否、精度、p95遅延を確認し、前のモデルと設定を保存します。

[モデルサーバー通信仕様](MODEL_PROTOCOL.md) · [MJ Hubによる文章の補正](LLM.md) · [運用と検証](OPERATIONS.md)

---

**原文**
[docs/backend/LANGUAGE_MODEL_GUIDE.md](../../../docs/backend/LANGUAGE_MODEL_GUIDE.md)
