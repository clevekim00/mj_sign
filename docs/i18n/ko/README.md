# SignBridge 안내서

**한국어** · [English](../en/README.md) · [日本語](../ja/README.md) · [简体中文](../zh/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Español](../es/README.md)

[SignBridge](../../../README_ko.md)

**음성 명령으로 할 수 있는 일이 늘어날수록, 농인과 수어 사용자도 같은 일을 자신의 언어로 할 수 있어야 공평합니다.**

[핵심 아이디어](CORE_IDEA.md) · [핵심 구조](PROJECT_ARCHITECTURE.md) · [샘플](SAMPLES.md) · [용어 정리](GLOSSARY.md)

LinguaSign은 메시지 입력창에 수어와 음성 버튼을 함께 제공합니다. 수어로 입력한 단어를 확인하고, 문장을 고친 뒤, 원할 때만 소리 내어 읽을 수 있습니다.

웹 개인 단어장은 직접 등록한 한국수어 단어의 손동작을 비교합니다. 서버의 7개 언어 경로는 기본적으로 모의 응답을 반환합니다. 연속 수어 통역에 필요한 학습 모델은 포함되어 있지 않습니다.

두 샘플의 화면 언어는 7가지입니다. 화면 언어를 바꿔도 선택한 수어나 음성·서버 설정은 유지됩니다. 음성 입력과 읽어주기의 지원 범위는 브라우저와 기기에 따라 달라집니다.

[입력 안내서](SIGN_INPUT_GUIDE.md) · [샘플 실행](SAMPLES.md)

## 빠른 시작

저장소 루트에서 시작합니다. 아래 블록은 각각 새 터미널에서 실행하세요.

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

터미널에 표시된 로컬 주소를 엽니다. 카메라를 허용하고 개인 단어장에서 한 단어를 등록하세요. 웹 개인 단어장은 모델 서버 없이 시작할 수 있습니다.

## 입력과 샘플

- [수어와 음성으로 메시지 쓰기](SIGN_INPUT_GUIDE.md)
- [웹·앱 샘플 실행](SAMPLES.md)
- [기기 내 인식과 서버 인식 전환](DUAL_MODE_SIGN_RECOGNITION_DESIGN.md)
- [서버와 앱 데모](SIGN_GEMMA_APP_DEMO.md)

## 통합과 통신 규약

- [시스템 구조](PROJECT_ARCHITECTURE.md)
- [입력창 통합과 API·SPI](API_SPI_REFERENCE.md)
- [실시간 전송과 오류 복구](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md)
- [모델 서버 통신 규약](MODEL_PROTOCOL.md)

## 언어·모델·운영

- [언어와 모델 추가](LANGUAGE_MODEL_GUIDE.md)
- [MJ Hub와 문장 보정](LLM.md)
- [텍스트·음성에서 수어 동작으로](SIGN_SYNTHESIS_DESIGN.md)
- [운영과 검증](OPERATIONS.md)

## 평가와 설계 기록

- [구현 점검과 개선 순서](REVIEW_AND_ENHANCEMENT_PLAN.md)
- [접근성 설계와 평가](SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)
- [SignGemma 조사 기록](SIGN_GEMMA_RESEARCH.md)
- [초기 Gemma 2 개발 요청서](PROMPT_LLM_INTEGRATION.md)

## 프로젝트 소개와 홍보

- [LinguaSign 소개](PROJECT_PROMOTION.md)
- [홍보 게시글 초안](SOCIAL_POSTS.md)

---

**관련 원문**
[docs/README.md](../../../docs/README.md) · [docs/backend/README.md](../../../docs/backend/README.md) · [docs/embedded/README.md](../../../docs/embedded/README.md)
