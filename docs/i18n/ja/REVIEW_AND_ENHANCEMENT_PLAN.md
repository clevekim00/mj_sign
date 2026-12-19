# 実装レビューと改善の優先順位

[한국어](../ko/REVIEW_AND_ENHANCEMENT_PLAN.md) · [English](../en/REVIEW_AND_ENHANCEMENT_PLAN.md) · **日本語** · [简体中文](../zh/REVIEW_AND_ENHANCEMENT_PLAN.md) · [Français](../fr/REVIEW_AND_ENHANCEMENT_PLAN.md) · [Deutsch](../de/REVIEW_AND_ENHANCEMENT_PLAN.md) · [Español](../es/REVIEW_AND_ENHANCEMENT_PLAN.md)

[ユーザー・開発者ガイド](README.md) · [SignBridge](../../../README_ja.md)

ウェブ版の個人用単語帳は、自分で登録した韓国手話の単語と手の動きを照合します。サーバーの7言語の経路は初期設定で模擬応答を返します。連続した手話を通訳する学習済みモデルは同梱していません。

## P1 · WebSocket · LLM

接続状態・エラー・認識結果を分けます。状態や模擬結果が入力されないことを検証します。自動補正は信頼度の基準を満たす実際の確定結果に限定し、失敗時は原文を残します。

## P2 · Flutter · MediaPipe

実機で抽出器を接続し、権限拒否・カメラ切り替え・フレーム欠落・セッション解放を検証します。

## P3 · Kafka · RabbitMQ

ブローカーと推論サーバーを別々に監視し、送信から結果受信までと復旧後の重複を調べます。

[ウェブとアプリのサンプル実行](SAMPLES.md) · [運用と検証](OPERATIONS.md) · [アクセシビリティ設計と評価](SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)

---

**原文**
[docs/backend/REVIEW_AND_ENHANCEMENT_PLAN.md](../../../docs/backend/REVIEW_AND_ENHANCEMENT_PLAN.md)
