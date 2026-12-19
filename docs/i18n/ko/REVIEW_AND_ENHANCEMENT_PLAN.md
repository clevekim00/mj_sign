# 구현 점검과 개선 순서

**한국어** · [English](../en/REVIEW_AND_ENHANCEMENT_PLAN.md) · [日本語](../ja/REVIEW_AND_ENHANCEMENT_PLAN.md) · [简体中文](../zh/REVIEW_AND_ENHANCEMENT_PLAN.md) · [Français](../fr/REVIEW_AND_ENHANCEMENT_PLAN.md) · [Deutsch](../de/REVIEW_AND_ENHANCEMENT_PLAN.md) · [Español](../es/REVIEW_AND_ENHANCEMENT_PLAN.md)

[사용자·개발자 안내서](README.md) · [SignBridge](../../../README_ko.md)

웹 개인 단어장은 직접 등록한 한국수어 단어의 손동작을 비교합니다. 서버의 7개 언어 경로는 기본적으로 모의 응답을 반환합니다. 연속 수어 통역에 필요한 학습 모델은 포함되어 있지 않습니다.

## P1 · WebSocket · LLM

연결 상태, 오류, 인식 결과를 구분합니다. 상태 문구나 모의 응답이 입력창에 들어가지 않는지 회귀 테스트합니다. 자동 문장 보정은 신뢰도 기준을 넘는 실제 최종 결과로 제한하고 실패 시 원문을 남깁니다.

## P2 · Flutter · MediaPipe

실제 기기에서 추출기를 연결해 권한 거부, 카메라 전환, 프레임 누락과 세션 정리를 검증합니다.

## P3 · Kafka · RabbitMQ

브로커와 추론 서버의 상태를 나눠 관찰합니다. 실제 요청 발행부터 결과 소비까지 확인하고 장애 후 중복 응답을 검사합니다.

[웹·앱 샘플 실행](SAMPLES.md) · [운영과 검증](OPERATIONS.md) · [접근성 설계와 평가](SIGN_LANGUAGE_AI_LIBRARY_REVIEW_AND_ACCESSIBILITY_PROPOSAL.md)

---

**관련 원문**
[docs/backend/REVIEW_AND_ENHANCEMENT_PLAN.md](../../../docs/backend/REVIEW_AND_ENHANCEMENT_PLAN.md)
