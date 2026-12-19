# 運用と検証

[한국어](../ko/OPERATIONS.md) · [English](../en/OPERATIONS.md) · **日本語** · [简体中文](../zh/OPERATIONS.md) · [Français](../fr/OPERATIONS.md) · [Deutsch](../de/OPERATIONS.md) · [Español](../es/OPERATIONS.md)

[ユーザー・開発者ガイド](README.md) · [SignBridge](../../../README_ja.md)

各ブロックは、リポジトリのルートで別々のターミナルを開いて実行します。

## HTTP · Kafka · RabbitMQ

ローカルサーバーを止め、ポートを空けます。基本経路を確認し、Docker Composeで転送方式を一つずつ検証します。`KEEP_STACK=1` は終了後もコンテナを残します。

```sh
./scripts/setup_mock_venv.sh
./scripts/verify_spring_openapi_smoke.sh
```

```sh
./scripts/verify_docker_http_stack.sh
```

```sh
./scripts/verify_kafka_stack.sh
```

```sh
./scripts/verify_rabbitmq_stack.sh
```

```sh
docker compose -f sample/backend/docker-compose.stack.http.yml up -d --build
```

## 稼働確認

```sh
curl -fsS http://localhost:8000/ready
curl -fsS http://localhost:8080/internal/healthz
curl -fsS http://localhost:8080/internal/readyz
curl -fsS http://localhost:8080/internal/metrics
curl -fsS http://localhost:8080/internal/metrics.prometheus
curl -fsS http://localhost:8080/v3/api-docs
```

[Swagger UI](http://localhost:8080/swagger-ui.html)

滞留時は `requestId` で送信・受信・応答を追跡し、再試行とDLQを調べます。外部接続にはWSS、`allowed-origin-patterns`、`SIGN_BRIDGE_WS_TOKEN` を設定し、トークンや入力をログに残しません。

```sh
docker compose -f sample/backend/docker-compose.stack.http.yml down
```

## スキーマ変更後

[landmark.proto](../../../sign/common/schema/landmark.proto)

```sh
./scripts/regenerate_protobuf.sh
./scripts/regenerate_mock_protobuf.sh
python3 scripts/run_eval_fixtures.py --fixtures docs/i18n/mock_profiles.json
```

[モデルサーバー通信仕様](MODEL_PROTOCOL.md) · [サーバーとアプリのデモ](SIGN_GEMMA_APP_DEMO.md) · [実装レビューと改善の優先順位](REVIEW_AND_ENHANCEMENT_PLAN.md)

---

**原文**
[sign/backend/README.md](../../../sign/backend/README.md) · [sign/common/README.md](../../../sign/common/README.md) · [sample/backend/README.md](../../../sample/backend/README.md) · [docs/backend/README.md](../../../docs/backend/README.md)
