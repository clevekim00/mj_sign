# 实现审查与改进顺序

[한국어](../ko/REVIEW_AND_ENHANCEMENT_PLAN.md) · [English](../en/REVIEW_AND_ENHANCEMENT_PLAN.md) · [日本語](../ja/REVIEW_AND_ENHANCEMENT_PLAN.md) · **简体中文** · [Français](../fr/REVIEW_AND_ENHANCEMENT_PLAN.md) · [Deutsch](../de/REVIEW_AND_ENHANCEMENT_PLAN.md) · [Español](../es/REVIEW_AND_ENHANCEMENT_PLAN.md)

[用户与开发者指南](README.md) · [SignBridge](../../../README_zh.md)

网页版个人词库将手部动作与用户录入的单个韩国手语词进行比对。服务器的七种语言配置默认返回模拟结果。项目不含连续手语翻译所需的训练模型。

## P1 · WebSocket · LLM

区分连接状态、错误和识别结果。验证状态及模拟输出不会写入输入框。仅自动润色达到置信阈值的真实最终结果，失败时保留原文。

## P2 · Flutter · MediaPipe

真机连接提取器，测试权限被拒、切换摄像头、丢帧和会话清理。

## P3 · Kafka · RabbitMQ

分别监控消息代理与推理服务，检查发布到消费的全流程及恢复后的重复响应。

[运行网页和应用示例](SAMPLES.md) · [运维和验证](OPERATIONS.md) · [无障碍设计与评估](SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)

---

**原始文档**
[docs/backend/REVIEW_AND_ENHANCEMENT_PLAN.md](../../../docs/backend/REVIEW_AND_ENHANCEMENT_PLAN.md)
