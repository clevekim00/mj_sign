# Backend samples

[한국어](../../docs/i18n/ko/OPERATIONS.md) · [English](../../docs/i18n/en/OPERATIONS.md) · [日本語](../../docs/i18n/ja/OPERATIONS.md) · [简体中文](../../docs/i18n/zh/OPERATIONS.md) · [Français](../../docs/i18n/fr/OPERATIONS.md) · [Deutsch](../../docs/i18n/de/OPERATIONS.md) · [Español](../../docs/i18n/es/OPERATIONS.md)

[입력창 통합 및 실행 가이드](../../docs/SIGN_INPUT_GUIDE.md) · [홍보 문안](../../docs/SOCIAL_POSTS.md)

- [수어 인식 모델 서버](model_server/README.md) · 좌표 기반 모델과 SignBridge의 연동을 검증합니다.
- [수어 영상 인식 API](model_server/sign_video/README.md) · 같은 서버에서 한국수어·미국수어 한 단어를 시험합니다. 자체 모델과 외부 Astra 중 하나를 선택합니다.
- `web_app/`: React/Capacitor/Tauri 데모
- `web/`: 최소 WebSocket 웹 예제
- `docker-compose*.yml`: HTTP, Kafka, RabbitMQ 통합 스택

HTTP 통합 검증:

```sh
./scripts/verify_docker_http_stack.sh
```


## 한국수어 단어장 실험

`sample/backend/web_app`에서 의존성을 설치한 후 `npm run dev`로 웹 데모를 연다.
**내 한국수어 단어장**을 선택한 뒤 카메라를 시작한다. 최초 실행 시 MediaPipe WASM과 손 추적 모델을 외부에서 받아온다.
이 모드에서는 손 좌표를 브리지로 전송하지 않는다.

1. 한국어 표기를 입력하고 **동작 등록**을 누른다. 1초 준비 후 2초 동안 손 전체가 보이도록 한 단어를 표현한다.
2. 같은 단어를 여러 번 시연한 후 다른 단어도 등록한다. 최대 60개 예시를 화면 메모리에 보관한다.
3. **단어 인식**을 눌러 같은 방식으로 시연한다. 단어 버튼을 누르면 해당 단어의 예시를 모두 삭제한다. 모드 전환과 새로고침은 단어장을 초기화한다.
4. **후보 넣기**로 입력한 뒤 문장을 편집하고 **읽어주기**로 재생한다. 카메라를 중지하면 마이크로도 입력할 수 있다.

손목 기준 정규화, 손 모양과 손목 이동량, 두 손의 상대 위치를 이용해 DTW 거리로 가장 가까운 예시를 찾는다.
거리가 멀거나 후보 간 차이가 작으면 인식을 보류한다. 임계값은 실험값이다.
등록하지 않은 단어, 얼굴·몸의 비수지 표현, 연속 문장 해석은 지원 범위 밖이다.
Node 24에서 `node --experimental-strip-types --test tests/ksl.test.mjs`로 합성 좌표 회귀 테스트를 실행할 수 있다.

서버 인식의 `sign-gemma-ko`와 `sign-gemma`는 기존 프로필 식별자다.
기본 응답은 `engine_mode=mock`, `confidence=0`이며 Google 모델 가중치를 포함하지 않는다.
외부 체크포인트 설정은 [모델 서버 안내](model_server/README.md)를 참고한다.
