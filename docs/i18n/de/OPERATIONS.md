# Betrieb und Prüfung

[한국어](../ko/OPERATIONS.md) · [English](../en/OPERATIONS.md) · [日本語](../ja/OPERATIONS.md) · [简体中文](../zh/OPERATIONS.md) · [Français](../fr/OPERATIONS.md) · **Deutsch** · [Español](../es/OPERATIONS.md)

[Handbuch für Anwender und Entwickler](README.md) · [SignBridge](../../../README_de.md)

Führen Sie jeden Block in einem eigenen Terminal im Stammverzeichnis des Repositorys aus.

## HTTP · Kafka · RabbitMQ

Stoppen Sie lokale Server, um die Ports freizugeben. Prüfen Sie zuerst die Standardverbindung, dann jeden Transport einzeln in Docker Compose. `KEEP_STACK=1` lässt die Container weiterlaufen.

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

## Dienste prüfen

```sh
curl -fsS http://localhost:8000/ready
curl -fsS http://localhost:8080/internal/healthz
curl -fsS http://localhost:8080/internal/readyz
curl -fsS http://localhost:8080/internal/metrics
curl -fsS http://localhost:8080/internal/metrics.prometheus
curl -fsS http://localhost:8080/v3/api-docs
```

[Swagger UI](http://localhost:8080/swagger-ui.html)

Verfolgen Sie bei Stau Versand, Empfang und Antwort über `requestId`. Prüfen Sie Wiederholungen und die DLQ. Konfigurieren Sie extern WSS, `allowed-origin-patterns` und `SIGN_BRIDGE_WS_TOKEN`. Protokollieren Sie weder Token noch Eingaben.

```sh
docker compose -f sample/backend/docker-compose.stack.http.yml down
```

## Nach Schemaänderungen

[landmark.proto](../../../sign/common/schema/landmark.proto)

```sh
./scripts/regenerate_protobuf.sh
./scripts/regenerate_mock_protobuf.sh
python3 scripts/run_eval_fixtures.py --fixtures docs/i18n/mock_profiles.json
```

[Protokoll des Modellservers](MODEL_PROTOCOL.md) · [Server und App ausprobieren](SIGN_GEMMA_APP_DEMO.md) · [Technische Prüfung und Prioritäten](REVIEW_AND_ENHANCEMENT_PLAN.md)

---

**Originaldokumente**
[sign/backend/README.md](../../../sign/backend/README.md) · [sign/common/README.md](../../../sign/common/README.md) · [sample/backend/README.md](../../../sample/backend/README.md) · [docs/backend/README.md](../../../docs/backend/README.md)
