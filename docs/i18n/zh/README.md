# SignBridge 指南

[한국어](../ko/README.md) · [English](../en/README.md) · [日本語](../ja/README.md) · **简体中文** · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Español](../es/README.md)

[SignBridge](../../../README_zh.md)

**能用语音指令完成的事越来越多，聋人和其他手语使用者也应该能用自己的语言完成同样的事，这才公平。**

[核心理念](CORE_IDEA.md) · [核心架构](PROJECT_ARCHITECTURE.md) · [示例](SAMPLES.md) · [术语表](GLOSSARY.md)

LinguaSign 在消息框旁提供手语和语音输入按钮。先确认候选词，再编辑消息，需要时可以让设备朗读。

网页版个人词库将手部动作与用户录入的单个韩国手语词进行比对。服务器的七种语言配置默认返回模拟结果。项目不含连续手语翻译所需的训练模型。

两个示例均提供七种界面语言。切换界面语言会保留已选的手语、语音和服务器设置。 听写和朗读支持的语言因浏览器和设备而异。

[输入指南](SIGN_INPUT_GUIDE.md) · [运行示例](SAMPLES.md)

## 快速开始

每个命令块都从仓库根目录开始，在单独的终端中运行。

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

打开终端显示的本地地址，允许使用摄像头并在个人词库中登记一个手语词。此练习无需模型服务器。

## 输入与示例

- [用手语或语音输入消息](SIGN_INPUT_GUIDE.md)
- [运行网页和应用示例](SAMPLES.md)
- [切换端侧和服务器识别](DUAL_MODE_SIGN_RECOGNITION_DESIGN.md)
- [运行服务器和应用示例](SIGN_GEMMA_APP_DEMO.md)

## 集成与协议

- [系统架构](PROJECT_ARCHITECTURE.md)
- [输入框集成与 API、SPI](API_SPI_REFERENCE.md)
- [流式传输与错误恢复](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md)
- [模型服务协议](MODEL_PROTOCOL.md)

## 语言、模型与运维

- [添加语言和模型](LANGUAGE_MODEL_GUIDE.md)
- [使用 MJ Hub 润色文本](LLM.md)
- [从文本或语音生成手语动作](SIGN_SYNTHESIS_DESIGN.md)
- [运维和验证](OPERATIONS.md)

## 评估与设计记录

- [实现审查与改进顺序](REVIEW_AND_ENHANCEMENT_PLAN.md)
- [无障碍设计与评估](SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)
- [SignGemma 调研记录](SIGN_GEMMA_RESEARCH.md)
- [早期 Gemma 2 开发需求](PROMPT_LLM_INTEGRATION.md)

## 项目介绍与推广

- [LinguaSign 简介](PROJECT_PROMOTION.md)
- [社交平台文案草稿](SOCIAL_POSTS.md)

---

**原始文档**
[docs/README.md](../../../docs/README.md) · [docs/backend/README.md](../../../docs/backend/README.md) · [docs/embedded/README.md](../../../docs/embedded/README.md)
