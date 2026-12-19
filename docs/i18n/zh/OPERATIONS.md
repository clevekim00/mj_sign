# 运维和验证

[한국어](../ko/OPERATIONS.md) · [English](../en/OPERATIONS.md) · [日本語](../ja/OPERATIONS.md) · **简体中文** · [Français](../fr/OPERATIONS.md) · [Deutsch](../de/OPERATIONS.md) · [Español](../es/OPERATIONS.md)

[用户与开发者指南](README.md) · [SignBridge](../../../README_zh.md)

每个命令块都从仓库根目录开始，在单独的终端中运行。

## HTTP · Kafka · RabbitMQ

停止本地服务释放端口。先检查默认路径，再用 Docker Compose 逐一测试传输方式。设置 `KEEP_STACK=1` 可保留测试容器。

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

## 检查服务状态

```sh
curl -fsS http://localhost:8000/ready
curl -fsS http://localhost:8080/internal/healthz
curl -fsS http://localhost:8080/internal/readyz
curl -fsS http://localhost:8080/internal/metrics
curl -fsS http://localhost:8080/internal/metrics.prometheus
curl -fsS http://localhost:8080/v3/api-docs
```

[Swagger UI](http://localhost:8080/swagger-ui.html)

队列堵塞时按 `requestId` 追踪发布、消费和回复，检查重试和死信队列。外部访问需配置 WSS、`allowed-origin-patterns` 和 `SIGN_BRIDGE_WS_TOKEN`，日志排除令牌和用户输入。

```sh
docker compose -f sample/backend/docker-compose.stack.http.yml down
```

## 修改架构后

[landmark.proto](../../../sign/common/schema/landmark.proto)

```sh
./scripts/regenerate_protobuf.sh
./scripts/regenerate_mock_protobuf.sh
python3 scripts/run_eval_fixtures.py --fixtures docs/i18n/mock_profiles.json
```

[模型服务协议](MODEL_PROTOCOL.md) · [运行服务器和应用示例](SIGN_GEMMA_APP_DEMO.md) · [实现审查与改进顺序](REVIEW_AND_ENHANCEMENT_PLAN.md)

---

**原始文档**
[sign/backend/README.md](../../../sign/backend/README.md) · [sign/common/README.md](../../../sign/common/README.md) · [sample/backend/README.md](../../../sample/backend/README.md) · [docs/backend/README.md](../../../docs/backend/README.md)
