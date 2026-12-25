# 핵심 아이디어

**한국어** · [English](../en/CORE_IDEA.md) · [日本語](../ja/CORE_IDEA.md) · [简体中文](../zh/CORE_IDEA.md) · [Français](../fr/CORE_IDEA.md) · [Deutsch](../de/CORE_IDEA.md) · [Español](../es/CORE_IDEA.md)

[사용자·개발자 안내서](README.md) · [SignBridge](../../../README_ko.md)

[핵심 구조](PROJECT_ARCHITECTURE.md) · [샘플](SAMPLES.md) · [용어 정리](GLOSSARY.md)

SignBridge는 수어 인식 모델을 API로 제공합니다. 웹과 앱은 수어 영상이나 동작 좌표를 보내고, 사용자가 확인할 수 있는 텍스트 후보를 받습니다.

[수어 인식 모델 서빙](../../../sample/backend/model_server/README.md) · [KSL / ASL](../../../sample/backend/model_server/sign_video/README.md)

**음성 명령으로 할 수 있는 일이 늘어날수록, 농인과 수어 사용자도 같은 일을 자신의 언어로 할 수 있어야 공평합니다.**

말 한마디로 타이머를 맞출 수 있는데 수어를 쓰는 사람은 여러 메뉴를 거쳐야 한다면, 같은 기능이 있어도 경험은 다릅니다. 그 차이를 조금이라도 줄이고 싶어 SignBridge를 시작했습니다.

## 5분 타이머를 10분으로 잘못 인식했다면

목표는 수어로 타이머를 요청하고 화면에서 시간을 확인한 뒤, 잘못 읽힌 숫자를 직접 고치거나 요청을 취소할 수 있게 하는 것입니다. 타이머가 끝났다는 알림도 눈으로 확인할 수 있어야 합니다.

## 지금 시험할 수 있는 것

웹 샘플에서는 직접 등록한 한국수어 단어와 손동작을 비교합니다. 후보를 골라 문장을 고친 뒤 원할 때만 읽어주기를 누릅니다. 기기 명령 실행과 연속 수어 통역은 이 샘플의 기능에 포함되지 않습니다.

## [접근성 평가](SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)

농인을 비롯한 수어 사용자와 함께 같은 과제를 수행하는 데 필요한 시간과 단계를 입력 방식별로 비교합니다. 말하거나 소리를 듣지 않아도 과제를 끝낼 수 있는지, 오류를 고치는 데 몇 단계가 필요한지, 화면만 보고도 결과를 알 수 있는지 확인합니다.
