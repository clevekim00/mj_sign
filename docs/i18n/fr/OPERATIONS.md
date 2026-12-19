# Exploitation et vérification

[한국어](../ko/OPERATIONS.md) · [English](../en/OPERATIONS.md) · [日本語](../ja/OPERATIONS.md) · [简体中文](../zh/OPERATIONS.md) · **Français** · [Deutsch](../de/OPERATIONS.md) · [Español](../es/OPERATIONS.md)

[Guide utilisateur et développeur](README.md) · [SignBridge](../../../README_fr.md)

Exécutez chaque bloc dans un terminal distinct à la racine du dépôt.

## HTTP · Kafka · RabbitMQ

Arrêtez les serveurs locaux pour libérer les ports. Vérifiez le chemin par défaut puis testez chaque transport séparément avec Docker Compose. `KEEP_STACK=1` conserve les conteneurs.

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

## Vérifier les services

```sh
curl -fsS http://localhost:8000/ready
curl -fsS http://localhost:8080/internal/healthz
curl -fsS http://localhost:8080/internal/readyz
curl -fsS http://localhost:8080/internal/metrics
curl -fsS http://localhost:8080/internal/metrics.prometheus
curl -fsS http://localhost:8080/v3/api-docs
```

[Swagger UI](http://localhost:8080/swagger-ui.html)

En cas de blocage, suivez la publication, la consommation et la réponse par `requestId`. Vérifiez les tentatives et la file de rejet. Pour les accès externes, configurez WSS, `allowed-origin-patterns` et `SIGN_BRIDGE_WS_TOKEN`. Excluez jetons et saisies des journaux.

```sh
docker compose -f sample/backend/docker-compose.stack.http.yml down
```

## Après modification du schéma

[landmark.proto](../../../sign/common/schema/landmark.proto)

```sh
./scripts/regenerate_protobuf.sh
./scripts/regenerate_mock_protobuf.sh
python3 scripts/run_eval_fixtures.py --fixtures docs/i18n/mock_profiles.json
```

[Protocole du serveur de modèles](MODEL_PROTOCOL.md) · [Démonstration du serveur et de l’application](SIGN_GEMMA_APP_DEMO.md) · [Revue technique et priorités](REVIEW_AND_ENHANCEMENT_PLAN.md)

---

**Documents sources**
[sign/backend/README.md](../../../sign/backend/README.md) · [sign/common/README.md](../../../sign/common/README.md) · [sample/backend/README.md](../../../sample/backend/README.md) · [docs/backend/README.md](../../../docs/backend/README.md)
