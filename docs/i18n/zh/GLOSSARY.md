# 术语表

[한국어](../ko/GLOSSARY.md) · [English](../en/GLOSSARY.md) · [日本語](../ja/GLOSSARY.md) · **简体中文** · [Français](../fr/GLOSSARY.md) · [Deutsch](../de/GLOSSARY.md) · [Español](../es/GLOSSARY.md)

[用户与开发者指南](README.md) · [SignBridge](../../../README_zh.md)

[核心理念](CORE_IDEA.md) · [核心架构](PROJECT_ARCHITECTURE.md) · [示例](SAMPLES.md) · [无障碍评估](SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)

| 术语 | 在本项目中的含义 |
| --- | --- |
| **LinguaSign** | 供用户用手语输入并核对候选文本的产品。 |
| **SignBridge** | 连接应用与识别模型的平台。 |
| **SignInputKit** | 为应用添加手语输入的开发工具包。 |
| **KSL · ASL** | 韩国手语和美国手语是两种不同的语言。翻译界面不代表支持相应的手语识别。 |
| **STT · Sign to Text** | 在本项目中指把手语转换为候选文本。 |
| **ASR · Automatic Speech Recognition** | 把语音转为文字。要执行语音指令，应用还需要根据请求采取行动。 |
| **TTS · Text to Speech** | 用户选择后将文字读出声。 |
| **Sign to Speech** | 用户核对手语输入的内容后，再用 TTS 朗读。 |
| **Landmark** | 网页示例从视频中提取的手指关节等位置的坐标。 |
| **DTW · Dynamic Time Warping** | 即使动作快慢不同，也可以按时间顺序对齐，再与已录入的动作比较。 |
| **LLM · Large Language Model** | 识别后可选用的文字润色模型。这条路径向模型发送文本。 |
| **Mock** | 用于联调的模拟响应，不能当作实际手语识别结果。 |
