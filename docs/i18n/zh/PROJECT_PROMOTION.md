# LinguaSign 简介

[한국어](../ko/PROJECT_PROMOTION.md) · [English](../en/PROJECT_PROMOTION.md) · [日本語](../ja/PROJECT_PROMOTION.md) · **简体中文** · [Français](../fr/PROJECT_PROMOTION.md) · [Deutsch](../de/PROJECT_PROMOTION.md) · [Español](../es/PROJECT_PROMOTION.md)

[用户与开发者指南](README.md) · [SignBridge](../../../README_zh.md)

**能用语音指令完成的事越来越多，聋人和其他手语使用者也应该能用自己的语言完成同样的事，这才公平。**

[核心理念](CORE_IDEA.md) · [核心架构](PROJECT_ARCHITECTURE.md) · [示例](SAMPLES.md) · [术语表](GLOSSARY.md)

**为什么在麦克风旁加一个手语按钮**

看着消息输入框里的麦克风，我想，既然可以说出一条消息，为什么不能用手语表达呢？如果一项服务只接受语音，使用手语的聋人就可能被排除在对话之外。想到这种经历可能带来的难过和愤怒，我很想做点什么。

在我看来，无论用口语还是手语，每个人都有同样的机会用自己的语言参与交流，这才公平。我想从一个小小的输入框做起，尽一份力。于是就有了 LinguaSign。

在我看来，公平的用户体验意味着用手语也能独立完成整个操作。从发出指令、在屏幕上核对识别结果，到出错时修改或取消，每一步都能自己做。

LinguaSign 在消息框旁提供手语和语音输入按钮。先确认候选词，再编辑消息，需要时可以让设备朗读。

先录下常用问候语。下次做出相同动作，确认候选词即可插入消息。朗读前，仍可逐字修改。

网页版个人词库将手部动作与用户录入的单个韩国手语词进行比对。服务器的七种语言配置默认返回模拟结果。项目不含连续手语翻译所需的训练模型。

## 运行示例

[运行示例](SAMPLES.md) · [手语视频服务器](../../../sample/backend/model_server/sign_video/README.md) · [网页输入框](../../../sample/backend/web_app/README.md)

两个示例均提供七种界面语言。切换界面语言会保留已选的手语、语音和服务器设置。

## React · Capacitor · Flutter

开发示例可用于聊天或搜索框。先在网页体验个人词库，再查看应用的输入按钮和结果处理。

[用手语或语音输入消息](SIGN_INPUT_GUIDE.md) · [运行网页和应用示例](SAMPLES.md) · [输入框集成与 API、SPI](API_SPI_REFERENCE.md) · [社交平台文案草稿](SOCIAL_POSTS.md)

---

**原始文档**
[docs/embedded/PROJECT_PROMOTION_EN.md](../../../docs/embedded/PROJECT_PROMOTION_EN.md) · [docs/embedded/PROJECT_PROMOTION_KO.md](../../../docs/embedded/PROJECT_PROMOTION_KO.md)
