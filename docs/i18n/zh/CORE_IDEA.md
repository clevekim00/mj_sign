# 核心理念

[한국어](../ko/CORE_IDEA.md) · [English](../en/CORE_IDEA.md) · [日本語](../ja/CORE_IDEA.md) · **简体中文** · [Français](../fr/CORE_IDEA.md) · [Deutsch](../de/CORE_IDEA.md) · [Español](../es/CORE_IDEA.md)

[用户与开发者指南](README.md) · [SignBridge](../../../README_zh.md)

[核心架构](PROJECT_ARCHITECTURE.md) · [示例](SAMPLES.md) · [术语表](GLOSSARY.md)

SignBridge 通过 API 提供手语识别模型服务。网页和应用发送手语视频或关键点坐标，接收供用户核对的候选文本。

[手语识别模型服务](../../../sample/backend/model_server/README.md) · [KSL / ASL](../../../sample/backend/model_server/sign_video/README.md)

**能用语音指令完成的事越来越多，聋人和其他手语使用者也应该能用自己的语言完成同样的事，这才公平。**

说一句话就能设好计时器，而用手语的人却要翻好几层菜单。即使功能相同，使用起来也有差别。我希望缩小这个差距，于是开始了 SignBridge 项目。

## 想设 5 分钟，却识别成了 10 分钟怎么办？

我们的目标是让用户用手语设置计时器，在屏幕上核对时间，开始前能改正数字或取消操作。时间到了，也能看到提醒。

## 现在可以试什么

网页示例将手部动作与自己录入的韩国手语单词进行比对。选中候选词后可以编辑消息，需要时才点朗读。此示例不支持控制设备或翻译连续手语。

## [无障碍评估](SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)

邀请聋人和其他手语使用者一起测试同一项任务，看看能否在不用说话、听声音的情况下独立完成，修改需要几步，以及能否注意到结果。
