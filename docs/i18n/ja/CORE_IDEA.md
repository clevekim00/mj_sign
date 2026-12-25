# 基本の考え方

[한국어](../ko/CORE_IDEA.md) · [English](../en/CORE_IDEA.md) · **日本語** · [简体中文](../zh/CORE_IDEA.md) · [Français](../fr/CORE_IDEA.md) · [Deutsch](../de/CORE_IDEA.md) · [Español](../es/CORE_IDEA.md)

[ユーザー・開発者ガイド](README.md) · [SignBridge](../../../README_ja.md)

[システム構成](PROJECT_ARCHITECTURE.md) · [サンプル](SAMPLES.md) · [用語集](GLOSSARY.md)

SignBridgeは手話認識モデルをAPIで提供します。ウェブやアプリから手話の映像または動作の座標を送り、利用者が確認できるテキスト候補を受け取ります。

[手話認識モデルの提供](../../../sample/backend/model_server/README.md) · [KSL / ASL](../../../sample/backend/model_server/sign_video/README.md)

**音声で操作できることが増えるほど、ろう者をはじめ、手話を使う人も自分の言語で同じことができてこそ公平だと考えます。**

声ならひと言でタイマーを設定できるのに、手話を使うときにはいくつもメニューを開く必要があるとしたら、同じ機能でも手間が違います。その差を少しでも縮めたくてSignBridgeを始めました。

## 5分のつもりが10分と認識されたら

手話でタイマーの設定を頼み、画面で時間を確認して、開始前に数字を直したり取り消したりできることが目標です。時間が来たことも目で確認できるようにします。

## 今試せること

ウェブ版のサンプルでは、自分で登録した韓国手話の単語と手の動きを照合します。候補を選んで文章を直し、必要なときだけ読み上げます。端末の操作や連続した手話の通訳には対応していません。

## [アクセシビリティ評価](SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)

ろう者を含む手話ユーザーと一緒に、同じ課題を音声に頼らず一人で完了できるか、修正に何回操作が必要か、結果に気づけるかを確かめます。
