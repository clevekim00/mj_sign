# Operations and verification

[한국어](../ko/OPERATIONS.md) · **English** · [日本語](../ja/OPERATIONS.md) · [简体中文](../zh/OPERATIONS.md) · [Français](../fr/OPERATIONS.md) · [Deutsch](../de/OPERATIONS.md) · [Español](../es/OPERATIONS.md)

[User and developer guide](README.md) · [SignBridge](../../../README_en.md)

Start each command block in a separate terminal at the repository root.

## HTTP · Kafka · RabbitMQ

Stop local servers to free the ports. Check the default path first. In Docker Compose, test one transport at a time. Use `KEEP_STACK=1` to retain containers after a check.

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

## Check service health

```sh
curl -fsS http://localhost:8000/ready
curl -fsS http://localhost:8080/internal/healthz
curl -fsS http://localhost:8080/internal/readyz
curl -fsS http://localhost:8080/internal/metrics
curl -fsS http://localhost:8080/internal/metrics.prometheus
curl -fsS http://localhost:8080/v3/api-docs
```

[Swagger UI](http://localhost:8080/swagger-ui.html)

If the queue stalls, trace publication, consumption and reply by `requestId`. Inspect retries and the dead-letter queue (DLQ). For external access configure WSS, `allowed-origin-patterns` and `SIGN_BRIDGE_WS_TOKEN`. Exclude tokens and user input from logs.

```sh
docker compose -f sample/backend/docker-compose.stack.http.yml down
```

## After a schema change

[landmark.proto](../../../sign/common/schema/landmark.proto)

```sh
./scripts/regenerate_protobuf.sh
./scripts/regenerate_mock_protobuf.sh
python3 scripts/run_eval_fixtures.py --fixtures docs/i18n/mock_profiles.json
```

[Model server protocol](MODEL_PROTOCOL.md) · [Run the server and app demo](SIGN_GEMMA_APP_DEMO.md) · [Implementation review and priorities](REVIEW_AND_ENHANCEMENT_PLAN.md)

---

**Source documents**
[sign/backend/README.md](../../../sign/backend/README.md) · [sign/common/README.md](../../../sign/common/README.md) · [sample/backend/README.md](../../../sample/backend/README.md) · [docs/backend/README.md](../../../docs/backend/README.md)
