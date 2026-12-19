# モデルサーバー通信仕様

[한국어](../ko/MODEL_PROTOCOL.md) · [English](../en/MODEL_PROTOCOL.md) · **日本語** · [简体中文](../zh/MODEL_PROTOCOL.md) · [Français](../fr/MODEL_PROTOCOL.md) · [Deutsch](../de/MODEL_PROTOCOL.md) · [Español](../es/MODEL_PROTOCOL.md)

[ユーザー・開発者ガイド](README.md) · [SignBridge](../../../README_ja.md)

## GET /api/v2/model-profiles

```json
{
  "default_profile": {
    "locale": "ko-KR",
    "sign_language": "ksl",
    "model_profile": "sign-gemma-ko",
    "protocol_version": "signbridge-model-v1",
    "is_default": true
  },
  "profiles": [
    {
      "locale": "en-US",
      "sign_language": "asl",
      "model_profile": "sign-gemma",
      "protocol_version": "signbridge-model-v1",
      "is_default": false
    }
  ]
}
```

ブリッジの一覧は経路の設定です。モデル側の `/ready` でmodeとloaded_profilesを別に確認します。未登録や不一致はREST合成で400、WebSocketではunsupported-profileの後に切断されます。

## POST /api/v2/recognize

例のprotobuf_b64を、直列化したClientStreamChunkのBase64に置き換えます。セッションIDとフレーム数を中身に合わせます。HTTPとキューで同じフィールド名を使います。

```json
{
  "session_id": "sample-en",
  "protobuf_b64": "BASE64_PROTOBUF_CLIENT_STREAM_CHUNK",
  "frame_count": 12,
  "transport": "protobuf-b64",
  "client_schema_version": "v1",
  "protocol_version": "signbridge-model-v1",
  "locale": "en-US",
  "sign_language": "asl",
  "model_profile": "sign-gemma"
}
```

```json
{
  "session_id": "sample-en",
  "text": "Nice to meet you.",
  "is_final": true,
  "confidence": 0.94,
  "processing_time_ms": 128,
  "model_version": "example-v1",
  "protocol_version": "signbridge-model-v1",
  "locale": "en-US",
  "sign_language": "asl",
  "model_profile": "sign-gemma",
  "error": null,
  "engine_mode": "real",
  "segment_id": "s1"
}
```

| HTTP | FastAPI |
| --- | --- |
| 400 | Base64 · Protobuf · session_id · frame_count · model_profile · sign_language |
| 503 | /ready · checkpoint · factory · SIGN_RECOGNITION_PROFILES |
| 500 | recognize() |

## 学習済みモデルの接続

ファクトリーはチェックポイントのパスを受け、次のメソッドを持つオブジェクトを返します。対応するプロファイルだけを許可します。省略時は既定の1件のみです。模擬応答の信頼度は0です。

```python
def recognize(self, *, chunk, profile) -> tuple[str, float]:
    ...
```

```sh
cd sample/backend/model_server
export SIGN_USE_REAL_MODEL=true
export SIGN_RECOGNITION_ENGINE_FACTORY=my_engine:create_engine
export SIGN_RECOGNITION_CHECKPOINT_PATH=/models/checkpoint
export SIGN_GEMMA_DEFAULT_PROFILE=sign-gemma-ko
export SIGN_RECOGNITION_PROFILES=sign-gemma-ko
.venv/bin/python main.py
```

モジュールとパスは実環境に合わせます。モデル版を記録し、非互換の変更ではプロトコル版を上げます。旧mj-sign-model-v1はsignbridge-model-v1に正規化します。

[main.py](../../../sample/backend/model_server/main.py) · [recognition_engine.py](../../../sample/backend/model_server/recognition_engine.py) · [Dockerfile.real](../../../sample/backend/model_server/Dockerfile.real)

[言語とモデルの追加](LANGUAGE_MODEL_GUIDE.md) · [テキスト・音声から手話動作を生成](SIGN_SYNTHESIS_DESIGN.md) · [MJ Hubによる文章の補正](LLM.md)

---

**原文**
[docs/backend/MODEL_PROTOCOL.md](../../../docs/backend/MODEL_PROTOCOL.md) · [sample/backend/model_server/README.md](../../../sample/backend/model_server/README.md)
