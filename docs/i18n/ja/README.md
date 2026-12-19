# SignBridge ガイド

[한국어](../ko/README.md) · [English](../en/README.md) · **日本語** · [简体中文](../zh/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Español](../es/README.md)

[SignBridge](../../../README_ja.md)

LinguaSignでは、メッセージ欄の横に手話入力と音声入力のボタンが並びます。候補を確認して文章を編集し、必要なときに読み上げられます。

ウェブ版の個人用単語帳は、自分で登録した韓国手話の単語と手の動きを照合します。サーバーの7言語の経路は初期設定で模擬応答を返します。連続した手話を通訳する学習済みモデルは同梱していません。

ウェブ画面は主に韓国語です。[入力ガイド](SIGN_INPUT_GUIDE.md)でボタン名の対訳を確認できます。音声入力や読み上げの対応言語はブラウザーと端末によって異なります。

## クイックスタート

各ブロックは、リポジトリのルートで別々のターミナルを開いて実行します。

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

ターミナルのローカルURLを開き、カメラを許可して個人単語帳に一語登録します。この練習はモデルサーバーなしで試せます。

## 入力とサンプル

- [手話や音声でメッセージを書く](SIGN_INPUT_GUIDE.md)
- [ウェブとアプリのサンプル実行](SAMPLES.md)
- [端末内認識とサーバー認識の切り替え](DUAL_MODE_SIGN_RECOGNITION_DESIGN.md)
- [サーバーとアプリのデモ](SIGN_GEMMA_APP_DEMO.md)

## 統合と通信仕様

- [システム構成](PROJECT_ARCHITECTURE.md)
- [入力欄の統合とAPI・SPI](API_SPI_REFERENCE.md)
- [ストリーミングとエラー対処](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md)
- [モデルサーバー通信仕様](MODEL_PROTOCOL.md)

## 言語・モデル・運用

- [言語とモデルの追加](LANGUAGE_MODEL_GUIDE.md)
- [MJ Hubによる文章の補正](LLM.md)
- [テキスト・音声から手話動作を生成](SIGN_SYNTHESIS_DESIGN.md)
- [運用と検証](OPERATIONS.md)

## 評価と設計記録

- [実装レビューと改善の優先順位](REVIEW_AND_ENHANCEMENT_PLAN.md)
- [アクセシビリティ設計と評価](SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)
- [SignGemma 調査記録](SIGN_GEMMA_RESEARCH.md)
- [初期のGemma 2開発依頼](PROMPT_LLM_INTEGRATION.md)

## プロジェクト紹介と広報

- [LinguaSignの紹介](PROJECT_PROMOTION.md)
- [SNS投稿案](SOCIAL_POSTS.md)

---

**原文**
[docs/README.md](../../../docs/README.md) · [docs/backend/README.md](../../../docs/backend/README.md) · [docs/embedded/README.md](../../../docs/embedded/README.md)
