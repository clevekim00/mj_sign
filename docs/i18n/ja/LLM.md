# MJ Hubによる文章の補正

[한국어](../ko/LLM.md) · [English](../en/LLM.md) · **日本語** · [简体中文](../zh/LLM.md) · [Français](../fr/LLM.md) · [Deutsch](../de/LLM.md) · [Español](../es/LLM.md)

[ユーザー・開発者ガイド](README.md) · [SignBridge](../../../README_ja.md)

認識モデルの出力を整えます。自動補正は実モデルの確定結果が既定の信頼度0.6以上の場合に行います。個人用単語帳や音声入力は自動送信しません。

## macOSでQwen3を実行する

[MJ Local LLM Hub · LiteRT](https://github.com/clevekim00/mj_llm_wapper/blob/main/docs/mj-llm-runtime.md)

隣の `mj_llm_wapper` にmacOSネイティブビルド、LiteRT、Qwen3 0.6Bを用意します。別の場所なら `MJ_HUB_REPO` を設定します。このリポジトリのルートで初回のみバンドルを作成します。

```sh
bash scripts/bundle_local_llm_macos.sh
build/local-llm/run recommend
```

ライブラリとモデルのハッシュを検証し、既存のバンドルを残します。保存先の変更は `SIGN_LLM_BUNDLE` で行います。Gitやモバイルアプリには含めません。両プロセスで同じトークンを使います。

```sh
export MJ_HUB_TOKEN="$(openssl rand -hex 32)"
export SIGN_TRANSLATION_PROVIDER=mj
export SIGN_TRANSLATION_MODEL=mj-llm/qwen3-0.6b
build/local-llm/run serve &
hub_pid=$!
(cd sign/backend/bridge && ./gradlew bootRun)
kill "$hub_pid"
```

## プロバイダーと送信設定

| 設定 | 既定値 | 選択肢 |
| --- | --- | --- |
| SIGN_TRANSLATION_PROVIDER | ollama | mj |
| MJ_HUB_URL | http://127.0.0.1:3210 | HTTPS |
| SIGN_TRANSLATION_MODEL | mj-llm/qwen3-0.6b | llm:translator |
| SIGN_TRANSLATION_ALLOW_EXTERNAL | false (local_only) | true (external_allowed) |
| sign.translation.timeout-ms | 5000 | ms |
| sign.translation.refinement-enabled | true | false |

トークンとプロバイダーの鍵はサーバーだけに置きます。local_onlyでもリモートハブには文章が届きます。外部モデルを有効にする前に送信先と同意を確認します。

## POST /api/v2/translate

```sh
curl -fsS http://127.0.0.1:8080/api/v2/translate \
  -H 'Content-Type: application/json' \
  -d '{"keywords":["I","eat","rice"],"locale":"en-US","sign_language":"asl"}'
```

空でないキーワード1～128個を指定します。空白で連結して4096文字以内です。空の項目はHTTP 400になります。`translatedText` を確認してください。障害、空応答、MJの長さ制限による打ち切り時には原文を保持します。読み上げ前に否定と数字を確認してください。

[bundle_local_llm_macos.sh](../../../scripts/bundle_local_llm_macos.sh) · [MjLlmProvider.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/MjLlmProvider.kt) · [SignTranslationService.kt](../../../sign/backend/bridge/src/main/kotlin/com/mj/sign/service/SignTranslationService.kt)

[言語とモデルの追加](LANGUAGE_MODEL_GUIDE.md) · [初期のGemma 2開発依頼](PROMPT_LLM_INTEGRATION.md)

---

**原文**
[docs/SIGN_INPUT_GUIDE.md](../../../docs/SIGN_INPUT_GUIDE.md) · [docs/backend/PROMPT_LLM_INTEGRATION.md](../../../docs/backend/PROMPT_LLM_INTEGRATION.md)
