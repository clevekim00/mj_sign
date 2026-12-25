# Documentation

[한국어](i18n/ko/README.md) · [English](i18n/en/README.md) · [日本語](i18n/ja/README.md) · [简体中文](i18n/zh/README.md) · [Français](i18n/fr/README.md) · [Deutsch](i18n/de/README.md) · [Español](i18n/es/README.md)

**음성 명령으로 할 수 있는 일이 늘어날수록, 농인과 수어 사용자도 같은 일을 자신의 언어로 할 수 있어야 공평합니다.**

[핵심 아이디어](i18n/ko/CORE_IDEA.md) · [핵심 구조](i18n/ko/PROJECT_ARCHITECTURE.md) · [샘플](i18n/ko/SAMPLES.md) · [용어 정리](i18n/ko/GLOSSARY.md)

## 다국어 문서 안내

7개 언어판은 각각 20개 주제와 목차로 구성됩니다. 위에서 언어를 선택한 뒤 각 페이지 상단에서 같은 주제의 다른 언어판으로 이동할 수 있습니다. 원문은 아래 폴더에 유지하고 사용 절차와 기술 설명을 주제별로 재구성했습니다.

| 언어 | 안내서 | 수어·음성 입력 | 모델 설정 | 홍보 문안 |
| --- | --- | --- | --- | --- |
| [한국어](../README_ko.md) | [목차](i18n/ko/README.md) | [사용법](i18n/ko/SIGN_INPUT_GUIDE.md) | [경로](i18n/ko/LANGUAGE_MODEL_GUIDE.md) | [3개 채널](i18n/ko/SOCIAL_POSTS.md) |
| [English](../README_en.md) | [목차](i18n/en/README.md) | [사용법](i18n/en/SIGN_INPUT_GUIDE.md) | [경로](i18n/en/LANGUAGE_MODEL_GUIDE.md) | [3개 채널](i18n/en/SOCIAL_POSTS.md) |
| [日本語](../README_ja.md) | [목차](i18n/ja/README.md) | [사용법](i18n/ja/SIGN_INPUT_GUIDE.md) | [경로](i18n/ja/LANGUAGE_MODEL_GUIDE.md) | [3개 채널](i18n/ja/SOCIAL_POSTS.md) |
| [简体中文](../README_zh.md) | [목차](i18n/zh/README.md) | [사용법](i18n/zh/SIGN_INPUT_GUIDE.md) | [경로](i18n/zh/LANGUAGE_MODEL_GUIDE.md) | [3개 채널](i18n/zh/SOCIAL_POSTS.md) |
| [Français](../README_fr.md) | [목차](i18n/fr/README.md) | [사용법](i18n/fr/SIGN_INPUT_GUIDE.md) | [경로](i18n/fr/LANGUAGE_MODEL_GUIDE.md) | [3개 채널](i18n/fr/SOCIAL_POSTS.md) |
| [Deutsch](../README_de.md) | [목차](i18n/de/README.md) | [사용법](i18n/de/SIGN_INPUT_GUIDE.md) | [경로](i18n/de/LANGUAGE_MODEL_GUIDE.md) | [3개 채널](i18n/de/SOCIAL_POSTS.md) |
| [Español](../README_es.md) | [목차](i18n/es/README.md) | [사용법](i18n/es/SIGN_INPUT_GUIDE.md) | [경로](i18n/es/LANGUAGE_MODEL_GUIDE.md) | [3개 채널](i18n/es/SOCIAL_POSTS.md) |

문서 언어와 수어 인식 범위는 별개입니다. [언어와 모델 추가](i18n/ko/LANGUAGE_MODEL_GUIDE.md)에서 기본 경로와 실제 모델 설정을 확인하세요.

수정 시 같은 주제의 7개 문서와 관련 원문을 함께 검토하고 저장소 루트에서 `python3 scripts/check_docs_i18n.py`를 실행합니다.

## 원문과 자료

- [기능 검토 · 웹과 앱 입력창 · 로컬 Qwen3 및 서버 연동](SIGN_INPUT_GUIDE.md)
- [7개 언어 홍보 문안](SOCIAL_POSTS.md)

- `embedded/`: 온디바이스 SDK, 제품 가치, 모델 조사 및 접근성 제안
- `backend/`: 서버 스트리밍, API/SPI, 모델 프로토콜, 운영 및 데모

프로젝트 전체 진입점과 최신 폴더 구조는 저장소 루트 `README.md`를 참고합니다.
