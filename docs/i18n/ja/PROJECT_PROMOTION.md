# LinguaSignの紹介

[한국어](../ko/PROJECT_PROMOTION.md) · [English](../en/PROJECT_PROMOTION.md) · **日本語** · [简体中文](../zh/PROJECT_PROMOTION.md) · [Français](../fr/PROJECT_PROMOTION.md) · [Deutsch](../de/PROJECT_PROMOTION.md) · [Español](../es/PROJECT_PROMOTION.md)

[ユーザー・開発者ガイド](README.md) · [SignBridge](../../../README_ja.md)

**音声で操作できることが増えるほど、ろう者をはじめ、手話を使う人も自分の言語で同じことができてこそ公平だと考えます。**

[基本の考え方](CORE_IDEA.md) · [システム構成](PROJECT_ARCHITECTURE.md) · [サンプル](SAMPLES.md) · [用語集](GLOSSARY.md)

**マイクの隣に手話入力ボタンを置いた理由**

メッセージ欄のマイクを見て、声で入力できるのに、なぜ手話では入力できないのだろうと思いました。音声でしか参加できないサービスでは、手話を使うろう者が会話から取り残されてしまうことがあります。そのときの寂しさや怒りを想像すると、心が痛みました。

声で話す人も手話で話す人も、自分の言語で等しく参加できることが公平だと思います。少しでもその役に立ちたくて、まずはメッセージ欄から、LinguaSignの開発を始めました。

私が考える公平な使い心地とは、手話で指示を出し、画面で認識結果を確かめ、間違いを直したり取り消したりするまで、自分でできることです。

LinguaSignでは、メッセージ欄の横に手話入力と音声入力のボタンが並びます。候補を確認して文章を編集し、必要なときに読み上げられます。

よく使う挨拶を登録してみましょう。次に同じ動作をすると、候補を確認してメッセージに入れられます。読み上げる前に自分で文章を直せます。

ウェブ版の個人用単語帳は、自分で登録した韓国手話の単語と手の動きを照合します。サーバーの7言語の経路は初期設定で模擬応答を返します。連続した手話を通訳する学習済みモデルは同梱していません。

## サンプル

[サンプル](SAMPLES.md) · [手話動画サーバー](../../../sample/backend/model_server/sign_video/README.md) · [ウェブ入力欄](../../../sample/backend/web_app/README.md)

どちらのサンプルも表示言語は7種類です。表示を切り替えても、選択した手話や音声・サーバーの設定は変わりません。

## React · Capacitor · Flutter

チャットや検索欄向けの開発例です。ウェブの個人単語帳を試し、アプリの入力操作と結果処理を確認できます。

[手話や音声でメッセージを書く](SIGN_INPUT_GUIDE.md) · [ウェブとアプリのサンプル実行](SAMPLES.md) · [入力欄の統合とAPI・SPI](API_SPI_REFERENCE.md) · [SNS投稿案](SOCIAL_POSTS.md)

---

**原文**
[docs/embedded/PROJECT_PROMOTION_EN.md](../../../docs/embedded/PROJECT_PROMOTION_EN.md) · [docs/embedded/PROJECT_PROMOTION_KO.md](../../../docs/embedded/PROJECT_PROMOTION_KO.md)
