# LinguaSign 소개

**한국어** · [English](../en/PROJECT_PROMOTION.md) · [日本語](../ja/PROJECT_PROMOTION.md) · [简体中文](../zh/PROJECT_PROMOTION.md) · [Français](../fr/PROJECT_PROMOTION.md) · [Deutsch](../de/PROJECT_PROMOTION.md) · [Español](../es/PROJECT_PROMOTION.md)

[사용자·개발자 안내서](README.md) · [SignBridge](../../../README_ko.md)

**음성 명령으로 할 수 있는 일이 늘어날수록, 농인과 수어 사용자도 같은 일을 자신의 언어로 할 수 있어야 공평합니다.**

[핵심 아이디어](CORE_IDEA.md) · [핵심 구조](PROJECT_ARCHITECTURE.md) · [샘플](SAMPLES.md) · [용어 정리](GLOSSARY.md)

**마이크 옆에 수어 버튼을 둔 이유**

메시지 입력창의 마이크를 보다가 문득 궁금해졌습니다. 말로는 바로 메시지를 쓸 수 있는데, 수어로는 왜 그럴 수 없을까? 음성만 지원하는 서비스에서 수어를 쓰는 농인들이 대화에 끼지 못한다면 어떤 기분일지 생각해 봤습니다. 그때 느낄 수 있는 슬픔과 분노가 마음에 걸렸습니다.

말을 하든 수어를 쓰든, 누구나 자신의 언어로 대화에 참여할 기회가 있어야 공정하다고 믿습니다. 그 기회를 조금이라도 넓히고 싶어 LinguaSign을 만들기 시작했습니다.

제가 생각하는 공평한 사용자 경험은 수어로도 원하는 일을 처음부터 끝까지 직접 할 수 있는 것입니다. 명령을 내리고, 화면에서 결과를 확인하고, 잘못 인식된 내용을 고치거나 취소하는 과정까지 포함합니다.

LinguaSign은 메시지 입력창에 수어와 음성 버튼을 함께 제공합니다. 수어로 입력한 단어를 확인하고, 문장을 고친 뒤, 원할 때만 소리 내어 읽을 수 있습니다.

자주 쓰는 인사말을 직접 등록해 보세요. 다음에 같은 동작을 하면 제안된 단어를 확인하고 메시지에 넣을 수 있습니다. 읽어주기를 누르기 전까지 문장은 내 손으로 고칠 수 있습니다.

웹 개인 단어장은 직접 등록한 한국수어 단어의 손동작을 비교합니다. 서버의 7개 언어 경로는 기본적으로 모의 응답을 반환합니다. 연속 수어 통역에 필요한 학습 모델은 포함되어 있지 않습니다.

## 샘플 실행

[샘플 실행](SAMPLES.md) · [수어 영상 서버](../../../sample/backend/model_server/sign_video/README.md) · [웹 입력창](../../../sample/backend/web_app/README.md)

두 샘플의 화면 언어는 7가지입니다. 화면 언어를 바꿔도 선택한 수어나 음성·서버 설정은 유지됩니다.

## React · Capacitor · Flutter

채팅이나 검색 입력창에 연결할 수 있는 개발용 샘플입니다. 먼저 웹에서 개인 단어장을 체험하고 앱에서는 입력 버튼과 결과 처리를 살펴보세요.

[수어와 음성으로 메시지 쓰기](SIGN_INPUT_GUIDE.md) · [웹·앱 샘플 실행](SAMPLES.md) · [입력창 통합과 API·SPI](API_SPI_REFERENCE.md) · [홍보 게시글 초안](SOCIAL_POSTS.md)

---

**관련 원문**
[docs/embedded/PROJECT_PROMOTION_EN.md](../../../docs/embedded/PROJECT_PROMOTION_EN.md) · [docs/embedded/PROJECT_PROMOTION_KO.md](../../../docs/embedded/PROJECT_PROMOTION_KO.md)
