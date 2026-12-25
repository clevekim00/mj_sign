# 수어 인식 모델 서빙 · 영상 API

[한국어](../../../../docs/i18n/ko/SAMPLES.md) · [English](../../../../docs/i18n/en/SAMPLES.md) · [日本語](../../../../docs/i18n/ja/SAMPLES.md) · [简体中文](../../../../docs/i18n/zh/SAMPLES.md) · [Français](../../../../docs/i18n/fr/SAMPLES.md) · [Deutsch](../../../../docs/i18n/de/SAMPLES.md) · [Español](../../../../docs/i18n/es/SAMPLES.md)

웹이나 앱이 한국수어(KSL) 또는 미국수어(ASL) 영상 한 편을 보내면 모델 서버가 한 단어의 텍스트 후보를 반환합니다. 모델을 바꿔도 요청 경로와 후보 확인 방식은 같습니다. 웹 화면은 이 API를 시험하는 클라이언트입니다.

[모델 서버](../main.py) · [영상 API](api.py) · [영상 처리](video.py) · [Astra 어댑터](astra.py) · [테스트](test_api.py)

## 화면 언어

[샘플 실행 안내](../../../../docs/i18n/ko/SAMPLES.md)에 따라 서버를 시작한 뒤 [한국어](http://127.0.0.1:8765/?lang=ko) · [English](http://127.0.0.1:8765/?lang=en) · [日本語](http://127.0.0.1:8765/?lang=ja) · [简体中文](http://127.0.0.1:8765/?lang=zh) · [Français](http://127.0.0.1:8765/?lang=fr) · [Deutsch](http://127.0.0.1:8765/?lang=de) · [Español](http://127.0.0.1:8765/?lang=es) 중 하나로 열 수 있습니다.

화면 언어는 주소의 `lang`, 저장한 설정, 브라우저 선호 언어 목록 순으로 결정됩니다. 지원하는 언어가 하나도 없으면 영어로 표시됩니다. 화면 언어를 바꿔도 영상과 선택한 수어, 편집한 후보는 유지됩니다. 전송 전에는 새 언어로 안내를 읽고 다시 동의해 주세요. 인식 가능한 수어는 연결한 모델에 따라 달라집니다.

## 서버 구조

```mermaid
flowchart TD
  A[웹 또는 앱] --> B[FastAPI 모델 서버]
  B -->|좌표| C[기존 모델 또는 모의 응답]
  B -->|수어 영상| D[검증 및 무음 MP4 변환]
  D -->|checkpoint| E[서버에 로드한 수어 모델]
  D -->|astra| F[OpenAI 영상 분석 API]
  E --> G[텍스트 후보 또는 판독 보류]
  F --> G
```

기존 `POST /api/v2/recognize`는 SignBridge를 거쳐 들어오는 좌표 묶음을 받습니다. 영상 API는 같은 서버에 선택적으로 추가됩니다. 앱은 원본 영상을 보낼 때 별도 동의를 받고 아래 영상 경로를 직접 호출합니다. 기존 좌표를 자동으로 외부 서비스에 전달하지 않습니다.

| SIGN_VIDEO_PROVIDER | 영상 처리 | 추론 가능 조건 |
| --- | --- | --- |
| 설정 안 함 | 영상 API를 열지 않음 | 기존 좌표 API만 사용 |
| `preview` | 형식 검사와 무음 변환만 수행 | 후보 없음 |
| `checkpoint` | 서버 시작 시 자체 수어 모델을 한 번 로드 | 모델 파일과 로더 필요 |
| `astra` | 무음 영상을 OpenAI에 전송해 GPT-6.3 Astra 호출 | API 키와 모델 접근 권한 필요 |

영상 처리 방식은 프로세스당 하나입니다. 자체 모델 오류가 발생해도 외부 API로 전환하지 않습니다. Astra의 가중치는 이 서버에 설치되지 않습니다. 저장소에 학습된 수어 영상 모델은 포함하지 않습니다.

## 실행과 점검

저장소 루트에서 Python 3.13으로 실행합니다.

```sh
cd sample/backend/model_server
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements-video.txt
python -m unittest -v sign_video.test_api
SIGN_VIDEO_PROVIDER=preview python -m uvicorn main:app --host 127.0.0.1 --port 8765 --no-access-log
```

[웹 샘플](http://127.0.0.1:8765/) · [API 명세](http://127.0.0.1:8765/docs) · [영상 모델 상태](http://127.0.0.1:8765/api/v2/video/health)

`GET /api/v2/video/ready`는 영상 모델의 로컬 설정이 준비되면 200을 반환합니다. 전처리만 하거나 API 키가 빠졌으면 503입니다. 외부 모델의 권한과 실제 응답은 추론 요청으로 확인합니다. 기존 `/health`와 `/ready`는 좌표 경로에 해당합니다.

### 자체 수어 인식 모델 연결

다음은 운영자가 제공할 파이썬 모듈과 모델 경로를 지정하는 예입니다. 실제 모듈과 파일에 맞춰 바꾸세요.

```sh
SIGN_VIDEO_PROVIDER=checkpoint \
SIGN_VIDEO_ENGINE_FACTORY=my_sign_model:load \
SIGN_VIDEO_CHECKPOINT_PATH=/models/ksl \
python -m uvicorn main:app --host 127.0.0.1 --port 8766 --no-access-log
```

`load(path: str)`는 모델을 초기화한 후 아래 인터페이스를 구현하는 객체를 반환합니다. 서버는 한 프로세스에서 같은 모델의 추론을 직렬화합니다. 모델을 여러 번 로드하지 않으려면 워커 하나로 시작하세요.

```python
from typing import Protocol

class SignModel(Protocol):
    model_version: str
    sign_languages: tuple[str, ...]  # 예: ("ksl",) 또는 ("ksl", "asl")

    def recognize(self, *, video_mp4: bytes, sign_language: str) -> str | None: ...
```

판독이 어려우면 `None`을 반환합니다. 잘못된 모델 설정은 서버 시작을 중단합니다. 모델이 지원하지 않는 수어는 추론 전에 거절합니다. [연결 테스트](test_api.py)의 테스트 대역은 호출 규약만 검증합니다.

### Astra로 같은 요청 시험

서버 환경에만 `OPENAI_API_KEY`를 설정합니다. API 사용료와 영상 전송에 동의한 경우에만 호출하세요.

```sh
SIGN_VIDEO_PROVIDER=astra python -m uvicorn main:app --host 127.0.0.1 --port 8766 --no-access-log
```

Astra는 수어의 손 모양·방향·위치·움직임과 표정·자세를 함께 살펴보도록 요청합니다. 모델이 실제 프레임을 조회했다는 응답이 없으면 후보를 반환하지 않습니다. 현재 범위는 단일 수어 단어 실험입니다. 연속 수어 통역이나 실시간 인식 성능은 검증하지 않았습니다.

## 요청과 응답

`POST /api/v2/recognize/video/ksl`은 한국수어에서 한국어로, `POST /api/v2/recognize/video/asl`은 미국수어에서 영어로 후보를 요청합니다. 영상 바이트를 본문으로 보냅니다.

```sh
curl --fail-with-body http://127.0.0.1:8765/api/v2/recognize/video/ksl \
  -H 'Content-Type: video/mp4' -H 'X-Video-Consent: preview' \
  --data-binary @clip.mp4
```

위 추론 예제는 포트 8766을 사용합니다. 사용자가 처리 대상에 동의한 뒤 헤더를 서버의 선택값인 `checkpoint` 또는 `astra`로 맞춰야 합니다. 불일치하면 403을 반환합니다.

| status | candidate | 앱 동작 |
| --- | --- | --- |
| `validated` | null | 전처리한 프레임 수만 확인 |
| `review` | 문자열 | 사용자에게 후보를 보여 주고 선택·수정·거절을 기다림 |
| `uncertain` | null | 재촬영 또는 다른 입력 방법 안내 |

응답에는 `sign_language`, `locale`, `provider`, `model`, `frames`와 `requires_confirmation: true`가 포함됩니다. 후보를 자동으로 보내거나 실행하지 마세요.

## 영상과 개인정보

- 양손과 얼굴, 상체를 함께 촬영합니다. 무음 촬영은 최대 6초입니다. 파일 입력은 MP4 또는 WebM, 최대 8초, 12 MiB, 각 변 32~1920픽셀, 디코딩 512프레임까지입니다.
- 원본 파일에 소리가 있으면 로컬 서버까지 전송됩니다. 서버는 영상만 메모리에서 다시 인코딩합니다. 얼굴과 배경, 화면 속 자막은 남을 수 있습니다.
- Astra를 선택하면 무음 영상이 OpenAI에 전송됩니다. 업로드 시 1시간 만료를 설정하고 `store: false`로 추론합니다. 파일 ID를 받은 뒤에는 오류가 발생해도 삭제를 요청합니다. `file_deleted: false`는 삭제 미확인을 뜻합니다.
- 로컬 실험용이며 인증 기능은 없습니다. 공개 배포 전에 인증, TLS, 디코더 격리, 당사자 동의, 비용 제한 및 보관 정책을 검토하세요.

[OpenAI 영상 분석](https://developers.openai.com/api/docs/guides/tools-video-understanding) · [파일 만료 설정](https://developers.openai.com/api/reference/resources/files/methods/create)
