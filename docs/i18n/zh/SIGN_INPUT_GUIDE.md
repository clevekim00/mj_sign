# 用手语或语音输入消息

[한국어](../ko/SIGN_INPUT_GUIDE.md) · [English](../en/SIGN_INPUT_GUIDE.md) · [日本語](../ja/SIGN_INPUT_GUIDE.md) · **简体中文** · [Français](../fr/SIGN_INPUT_GUIDE.md) · [Deutsch](../de/SIGN_INPUT_GUIDE.md) · [Español](../es/SIGN_INPUT_GUIDE.md)

[用户与开发者指南](README.md) · [SignBridge](../../../README_zh.md)

**能用语音指令完成的事越来越多，聋人和其他手语使用者也应该能用自己的语言完成同样的事，这才公平。**

[核心理念](CORE_IDEA.md) · [核心架构](PROJECT_ARCHITECTURE.md) · [示例](SAMPLES.md) · [术语表](GLOSSARY.md)

LinguaSign 在消息框旁提供手语和语音输入按钮。先确认候选词，再编辑消息，需要时可以让设备朗读。

网页版个人词库将手部动作与用户录入的单个韩国手语词进行比对。服务器的七种语言配置默认返回模拟结果。项目不含连续手语翻译所需的训练模型。

## 快速开始

每个命令块都从仓库根目录开始，在单独的终端中运行。

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

[网页输入框](http://localhost:5173/input.html?lang=zh) · [工作室](http://localhost:5173/?lang=zh) · [Vite](../../../sample/backend/web_app/README.md)

两个示例均提供七种界面语言。切换界面语言会保留已选的手语、语音和服务器设置。

使用 Node 24，打开 Vite 显示的 localhost 地址。其他设备需通过 HTTPS 使用摄像头。首次运行会下载 MediaPipe 模型和 WASM 文件。

## 用摄像头录入一个词

1. 在个人词库模式下选择手语输入并允许使用摄像头，确保双手都在画面内。
2. 输入“谢谢”等标签并选择录入。倒计时一秒后，用两秒打出这个词。一个词可以录入多个样本。
3. 选择识别并重复动作。接受候选词后，系统会在光标处插入或替换选中的文字。错误的候选词可以跳过。
4. 停止摄像头后，点击麦克风进行一次语音输入。检查消息，点击扬声器朗读，再按一次停止。

## 使用视频文件

录入约两秒、只含一个词的视频，再用另一段视频识别。系统使用跟踪到手部的 8～32 帧，达到 32 帧即停止。动态时间规整算法（DTW）比较手形和手腕轨迹。手被遮挡或候选词相近时请重录。

## 한국어 ↔ 简体中文

| 한국어 | 简体中文 |
| --- | --- |
| 내 한국수어 단어장 | 我的韩国手语词库 |
| 수어 입력 | 手语输入 |
| 동작 등록 | 录入手语 |
| 단어 인식 | 识别单词 |
| 영상으로 등록 | 从视频录入 |
| 영상에서 인식 | 从视频识别 |
| 후보 넣기 | 插入 |
| 음성 입력 | 语音输入 |
| 읽어주기 | 朗读 |
| 서버 인식 | 服务器识别 |
| 영상 열기 | 打开视频 |

## 数据与权限

内存最多保存 60 个个人样本。点击词条可删除对应样本，刷新或切换模式会清空全部。在服务器模式选择语言，打开摄像头或文件。等最后一次响应后再关闭。开始新输入会清空待选词。

个人模式在本机处理坐标。服务器识别只发送手部坐标、会话和语言信息，不上传音视频。单独的手语合成按钮会将文本发送给服务器。语音输入和朗读可能使用设备或浏览器的外部服务。

[运行服务器和应用示例](SIGN_GEMMA_APP_DEMO.md) · [输入框集成与 API、SPI](API_SPI_REFERENCE.md) · [使用 MJ Hub 润色文本](LLM.md) · [从文本或语音生成手语动作](SIGN_SYNTHESIS_DESIGN.md)

---

**原始文档**
[docs/SIGN_INPUT_GUIDE.md](../../../docs/SIGN_INPUT_GUIDE.md) · [sample/backend/web_app/README.md](../../../sample/backend/web_app/README.md)
