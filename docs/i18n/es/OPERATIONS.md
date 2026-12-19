# Operación y verificación

[한국어](../ko/OPERATIONS.md) · [English](../en/OPERATIONS.md) · [日本語](../ja/OPERATIONS.md) · [简体中文](../zh/OPERATIONS.md) · [Français](../fr/OPERATIONS.md) · [Deutsch](../de/OPERATIONS.md) · **Español**

[Guía de uso y desarrollo](README.md) · [SignBridge](../../../README_es.md)

Ejecuta cada bloque en una terminal independiente desde la raíz del repositorio.

## HTTP · Kafka · RabbitMQ

Detén los servidores locales para liberar los puertos. Comprueba la ruta predeterminada y prueba cada transporte por separado con Docker Compose. `KEEP_STACK=1` conserva los contenedores.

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

## Comprobar los servicios

```sh
curl -fsS http://localhost:8000/ready
curl -fsS http://localhost:8080/internal/healthz
curl -fsS http://localhost:8080/internal/readyz
curl -fsS http://localhost:8080/internal/metrics
curl -fsS http://localhost:8080/internal/metrics.prometheus
curl -fsS http://localhost:8080/v3/api-docs
```

[Swagger UI](http://localhost:8080/swagger-ui.html)

Si se bloquea la cola, sigue el envío, el consumo y la respuesta por `requestId`. Revisa reintentos y mensajes fallidos. Para acceso externo configura WSS, `allowed-origin-patterns` y `SIGN_BRIDGE_WS_TOKEN`. Excluye tokens y entradas de los registros.

```sh
docker compose -f sample/backend/docker-compose.stack.http.yml down
```

## Tras cambiar el esquema

[landmark.proto](../../../sign/common/schema/landmark.proto)

```sh
./scripts/regenerate_protobuf.sh
./scripts/regenerate_mock_protobuf.sh
python3 scripts/run_eval_fixtures.py --fixtures docs/i18n/mock_profiles.json
```

[Protocolo del servidor de modelos](MODEL_PROTOCOL.md) · [Demostración del servidor y la aplicación](SIGN_GEMMA_APP_DEMO.md) · [Revisión y prioridades de mejora](REVIEW_AND_ENHANCEMENT_PLAN.md)

---

**Documentos originales**
[sign/backend/README.md](../../../sign/backend/README.md) · [sign/common/README.md](../../../sign/common/README.md) · [sample/backend/README.md](../../../sample/backend/README.md) · [docs/backend/README.md](../../../docs/backend/README.md)
