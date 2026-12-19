# 운영과 검증

**한국어** · [English](../en/OPERATIONS.md) · [日本語](../ja/OPERATIONS.md) · [简体中文](../zh/OPERATIONS.md) · [Français](../fr/OPERATIONS.md) · [Deutsch](../de/OPERATIONS.md) · [Español](../es/OPERATIONS.md)

[사용자·개발자 안내서](README.md) · [SignBridge](../../../README_ko.md)

저장소 루트에서 시작합니다. 아래 블록은 각각 새 터미널에서 실행하세요.

## HTTP · Kafka · RabbitMQ

로컬 서버를 종료해 포트를 비웁니다. 먼저 기본 경로를 점검하고 Docker Compose 환경에서는 필요한 전송 방식 하나씩 검증합니다. `KEEP_STACK=1`은 점검 후 컨테이너를 유지합니다.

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

## 상태 확인

```sh
curl -fsS http://localhost:8000/ready
curl -fsS http://localhost:8080/internal/healthz
curl -fsS http://localhost:8080/internal/readyz
curl -fsS http://localhost:8080/internal/metrics
curl -fsS http://localhost:8080/internal/metrics.prometheus
curl -fsS http://localhost:8080/v3/api-docs
```

[Swagger UI](http://localhost:8080/swagger-ui.html)

대기열이 멈추면 같은 `requestId`로 발행·소비·응답을 추적합니다. 재시도 횟수와 실패 큐(DLQ)를 점검하세요. 외부 접속 시 WSS, `allowed-origin-patterns`, `SIGN_BRIDGE_WS_TOKEN`을 설정하고 로그에서 토큰과 입력을 제외합니다.

```sh
docker compose -f sample/backend/docker-compose.stack.http.yml down
```

## 스키마 변경 후

[landmark.proto](../../../sign/common/schema/landmark.proto)

```sh
./scripts/regenerate_protobuf.sh
./scripts/regenerate_mock_protobuf.sh
python3 scripts/run_eval_fixtures.py --fixtures docs/i18n/mock_profiles.json
```

[모델 서버 통신 규약](MODEL_PROTOCOL.md) · [서버와 앱 데모](SIGN_GEMMA_APP_DEMO.md) · [구현 점검과 개선 순서](REVIEW_AND_ENHANCEMENT_PLAN.md)

---

**관련 원문**
[sign/backend/README.md](../../../sign/backend/README.md) · [sign/common/README.md](../../../sign/common/README.md) · [sample/backend/README.md](../../../sample/backend/README.md) · [docs/backend/README.md](../../../docs/backend/README.md)
