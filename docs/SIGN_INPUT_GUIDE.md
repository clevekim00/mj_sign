# LinguaSign 수어·음성 입력 가이드

[한국어](i18n/ko/SIGN_INPUT_GUIDE.md) · [English](i18n/en/SIGN_INPUT_GUIDE.md) · [日本語](i18n/ja/SIGN_INPUT_GUIDE.md) · [简体中文](i18n/zh/SIGN_INPUT_GUIDE.md) · [Français](i18n/fr/SIGN_INPUT_GUIDE.md) · [Deutsch](i18n/de/SIGN_INPUT_GUIDE.md) · [Español](i18n/es/SIGN_INPUT_GUIDE.md)

**음성 명령으로 할 수 있는 일이 늘어날수록, 농인과 수어 사용자도 같은 일을 자신의 언어로 할 수 있어야 공평합니다.**

[핵심 아이디어](i18n/ko/CORE_IDEA.md) · [핵심 구조](i18n/ko/PROJECT_ARCHITECTURE.md) · [샘플](i18n/ko/SAMPLES.md) · [용어 정리](i18n/ko/GLOSSARY.md)

메시지 입력창에 수어와 음성 버튼을 함께 붙이는 개발용 프로토타입입니다. 지금 직접 체험하기 좋은 경로는 **웹 개인 단어장 → 후보 확인 → 편집 → 읽어주기**입니다.

[홍보 문안 21개](SOCIAL_POSTS.md) · [웹 소스](../sample/backend/web_app/src/App.tsx) · [Flutter SDK](../sign/embedded/lib/src/sign_input_actions.dart) · [모델 서버](../sample/backend/model_server/README.md)

## 검토 결과와 구현 범위

| 기능 | 확인한 문제 | 현재 동작과 한계 |
|---|---|---|
| 영상 입력 | 웹 카메라만 연결됨 | 웹과 Capacitor 소스에서 카메라를 사용합니다. 두 모드 모두 기기에서 재생 가능한 동영상 파일도 선택합니다. 두 손의 좌표만 추출해 얼굴·자세 정보가 필요한 표현은 놓칠 수 있습니다. |
| Sign to Text | 자막과 편집창이 분리됨 | 개인 단어장 매칭 또는 실제 서버의 확정 후보를 사용자가 선택해 삽입합니다. 모의 응답은 입력에서 제외합니다. |
| Sign to Speech | 기존 수어 합성은 반대 방향 | 편집 후 읽어주기를 누르면 TTS가 동작합니다. 텍스트를 거치지 않는 직접 음성 생성은 후속 과제입니다. |
| 음성 입력 | 마이크가 입력창에 연결되지 않음 | 웹은 브라우저 음성 인식, Flutter 샘플은 speech_to_text를 사용합니다. 음성 서비스와 언어 지원은 기기에 따라 다릅니다. |
| LLM | Ollama 중심, 한·영 외 출력 언어가 한국어로 처리됨 | 7개 출력 언어 지시와 MJ Local LLM Hub 연동을 추가했습니다. 보정 품질은 모델별 검증이 필요합니다. |
| 앱 통합 | 모의 문장이나 미확정 결과가 입력으로 넘어갈 수 있음 | Flutter의 SignInputActions와 React의 SignInputTools를 호스트 앱에 연결합니다. 다른 앱에 버튼을 자동 추가하는 시스템 키보드나 브라우저 확장 기능은 없습니다. |

여기서 STT는 **Sign to Text**입니다. 마이크 받아쓰기는 ASR로 구분합니다. 기존 T2S와 STS는 각각 텍스트와 음성을 **수어 동작으로** 바꾸는 역방향 데모입니다.

## 1. 웹에서 직접 시연하기

저장소 루트에서 실행합니다. Node 24 기준입니다.

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

1. Vite가 표시하는 localhost 주소를 열고 **내 한국수어 단어장**에서 **수어 입력**을 누릅니다. 다른 기기에서 열 때는 HTTPS가 필요합니다.
2. 카메라에 손 전체가 보이도록 하고 ‘고맙습니다’처럼 등록할 단어를 적습니다. **동작 등록**을 누르면 1초 뒤부터 2초간 기록합니다. 같은 단어의 자연스러운 변형도 등록해 보세요.
3. **단어 인식**을 누르고 동작을 반복합니다. 제안이 맞으면 **후보 넣기**를 누릅니다. 커서 위치에 삽입하거나 선택한 글자를 교체합니다. 틀린 후보는 건너뜁니다.
4. 문장을 편집하고 **읽어주기**로 재생합니다. **재생 중지**로 멈출 수 있습니다. 카메라를 중지한 뒤 **음성 입력**을 누르면 한 번 받아씁니다.
5. 서버에 연결할 때는 **서버 인식**으로 전환해 언어를 고릅니다. **카메라 시작** 또는 **영상 열기**로 시작합니다. 파일은 음소거 상태로 기기에서 재생됩니다. 파일이 끝나면 마지막 구간을 전송합니다. 마지막 응답을 받은 뒤 **영상 닫기**를 누르세요.

카메라 없이 하려면 단어를 입력하고 **영상으로 등록**을 누릅니다. 하나의 동작이 담긴 2초 안팎의 영상을 고릅니다. **영상에서 인식**으로 같은 단어를 새로 촬영한 파일을 골라 비교합니다. 손을 추적한 8~32프레임을 사용하며 32프레임에서 자동으로 멈춥니다.

개인 모드는 MediaPipe 손 추적 모델과 WASM을 처음에 외부에서 불러옵니다. 등록 예시는 최대 60개이고 화면 메모리에만 있습니다. 모드 변경이나 새로고침으로 지워집니다. 손 모양과 손목의 이동 경로를 DTW로 비교하며, 등록하지 않은 단어나 연속 문장을 번역하지 않습니다.

서버 모드는 영상 원본과 오디오를 보내지 않습니다. 손 좌표와 세션·언어 정보를 보냅니다. 현재 화면의 서버 후보는 최대 60개까지 보관하며 새 입력을 시작하면 초기화됩니다. 웹은 화면을 벗어나면 영상과 음성 처리를 중지합니다. 음성 인식과 TTS는 OS 또는 브라우저 서비스로 처리되므로 외부 전송 여부를 확인하세요. 별도 수어 합성 데모는 버튼을 누르면 메시지를 서버로 전송합니다.

## 2. 언어와 모델 선택

| 출력 언어 | 수어 경로 | 언어 태그 | 모델 프로필 |
|---|---|---|---|
| 한국어 | 한국수어 KSL | ko-KR | sign-gemma-ko |
| 영어 | 미국수어 ASL | en-US | sign-gemma |
| 일본어 | 일본수어 JSL | ja-JP | sign-gemma-ja |
| 중국어 간체 | 중국수어 CSL | zh-CN | sign-gemma-zh |
| 프랑스어 | 프랑스수어 LSF | fr-FR | sign-gemma-fr |
| 독일어 | 독일수어 DGS | de-DE | sign-gemma-de |
| 스페인어 | 스페인수어 LSE | es-ES | sign-gemma-es |

위 표는 요청을 분기하는 설정입니다. 7개 경로에서 모의 응답과 출력 언어 지시를 제공합니다. 웹 입력창과 스튜디오의 화면 언어는 7개입니다. 영상 서버, 웹 입력창, 스튜디오는 주소의 `lang` 값, 저장한 화면 언어, 브라우저의 선호 언어 목록 순으로 처음 지원하는 언어를 선택합니다. 일치하는 언어가 없으면 영어로 열립니다. [샘플 안내](i18n/ko/SAMPLES.md)에서 실행한 뒤 화면 언어와 음성·서버 설정을 따로 고르세요. Google SignGemma 가중치나 각 수어의 학습된 통역 모델은 포함되어 있지 않습니다.

- 서버 시작은 [모델 실행 안내](../sample/backend/model_server/README.md)를 따릅니다. 브리지는 `sign/backend/bridge`에서 `./gradlew bootRun`으로 실행합니다. 웹 개발 기본 주소는 `127.0.0.1:8080`이며 `VITE_SIGN_BRIDGE_HOST`에 호스트와 포트를 지정할 수 있습니다.
- 실제 모델은 `SIGN_USE_REAL_MODEL=true`, `SIGN_RECOGNITION_ENGINE_FACTORY`, `SIGN_RECOGNITION_CHECKPOINT_PATH`가 필요합니다. `SIGN_RECOGNITION_PROFILES`에는 해당 체크포인트가 실제로 다루는 프로필만 쉼표로 구분해 넣습니다. 생략하면 기본 프로필 하나만 허용됩니다. `/ready`의 `mode`와 `loaded_profiles`를 확인하세요.
- 앱에 들어갈 서버 후보는 현재 세션의 `engine_mode=real`, `is_final=true`, 신뢰도 0.6 이상 1 이하인 결과입니다. 0.6은 초기 기준값이고 언어별 정확도를 뜻하지 않습니다. 서버가 보내는 단위는 프레임 구간이라 같은 단어가 여러 번 나올 수 있습니다.

## 3. MJ LLM Wrapper 연결

수어 인식기가 먼저 텍스트를 생성합니다. 그 뒤 SignBridge가 선택한 LLM이 문장을 다듬습니다. 개인 단어장과 마이크 입력은 자동으로 LLM에 전송되지 않습니다.

### macOS 로컬 오픈 웨이트 구성

[MJ Local LLM Hub 실행 안내](https://github.com/clevekim00/mj_llm_wapper/blob/main/docs/mj-llm-runtime.md)에 따라 native-macos 릴리스, LiteRT SDK와 Qwen3 0.6B를 준비합니다. 로컬 저장소의 실제 디렉터리명은 `mj_llm_wapper`입니다. 다른 위치에서는 `MJ_HUB_REPO`를 지정합니다.

```sh
# 저장소 루트에서 최초 한 번 실행
bash scripts/bundle_local_llm_macos.sh
build/local-llm/run recommend
```

스크립트는 Hub 실행 파일, LiteRT 라이브러리와 Qwen 가중치를 `build/local-llm`에 복사하고 허브의 잠금 파일 기준으로 라이브러리와 모델 해시를 확인합니다. 이미 있으면 보존합니다. 새 번들은 `SIGN_LLM_BUNDLE`에 별도 경로를 지정합니다. 개인 개발용 빌드 결과는 Git에서 제외됩니다. 모바일 앱 안에 이 모델을 포함하지 않습니다.

```sh
# 같은 셸에서 Hub를 시작한 다음 Bridge 실행
export MJ_HUB_TOKEN="$(openssl rand -hex 32)"
export SIGN_TRANSLATION_PROVIDER=mj
export SIGN_TRANSLATION_MODEL=mj-llm/qwen3-0.6b
build/local-llm/run serve &
hub_pid=$!
(cd sign/backend/bridge && ./gradlew bootRun)
# Bridge 종료 후 Hub 정리
kill "$hub_pid"
```

| 서버 설정 | 의미 |
|---|---|
| SIGN_TRANSLATION_PROVIDER | 기본 ollama 유지. mj를 지정하면 MJ Hub 호출 |
| MJ_HUB_URL | 기본 http://127.0.0.1:3210. 원격 주소는 HTTPS 사용 |
| MJ_HUB_TOKEN | 허브와 브리지에서 같은 토큰 사용. 프런트엔드에 넣지 않음 |
| SIGN_TRANSLATION_MODEL | 기본 mj-llm/qwen3-0.6b. 허브에 등록한 llm:translator 같은 별칭도 가능 |
| SIGN_TRANSLATION_ALLOW_EXTERNAL | 기본 false로 local_only 전송. 외부 제공자 사용 시 전송 범위와 동의를 확인한 뒤 true로 변경 |
| sign.translation.timeout-ms | MJ 요청의 기본 제한 시간 5000ms |
| sign.translation.refinement-enabled | 자동 문장 보정 여부. 기본 true. 명시적인 번역 API 요청은 별도 처리 |

허브의 내장 런타임은 짧은 문장용입니다. 원격 허브를 지정하면 로컬 전용 정책이어도 텍스트가 해당 허브까지 이동합니다. 인증 토큰과 외부 공급자 키는 서버에만 둡니다.

### 서버 API

```sh
curl -fsS http://127.0.0.1:8080/api/v2/translate \
  -H 'Content-Type: application/json' \
  -d '{"keywords":["오늘","학교","가다"],"locale":"ko-KR","sign_language":"ksl"}'
```

응답은 `translatedText`에 담깁니다. 자동 보정은 실제 모델의 확정 결과에만 적용하며 기본 신뢰도 기준은 0.6입니다. 공급자 오류, 응답 공백, MJ의 길이 제한으로 인한 잘림이 발생하면 입력 문장을 유지합니다. 생성된 문장은 의미가 달라질 수 있어 낭독 전에 사용자가 확인해야 합니다.

## 4. 기존 앱에 입력 버튼 붙이기

React에서는 [SignInputTools](../sample/backend/web_app/src/components/SignInputTools.tsx)에 제어 중인 input 또는 textarea의 ref, 값 변경 함수와 캡처 상태를 제공합니다. [App.tsx](../sample/backend/web_app/src/App.tsx)에 카메라, 동영상, 후보 대기열을 연결한 예제가 있습니다.

```tsx
<textarea ref={field} value={message} onChange={e => setMessage(e.target.value)} />
<SignInputTools key={locale} field={field} onChange={setMessage} locale={locale}
  active={capturing} onToggleSign={toggleCamera}
  suggestion={candidateText} onAccept={removeFirstCandidate} />
```

Capacitor에서는 웹 앱 디렉터리에서 `npm run build && npx cap copy`를 실행합니다. 실기기에서 127.0.0.1은 기기 자체이므로 접근 가능한 WSS 주소와 웹뷰 출처 허용 설정이 필요합니다. Web Speech API를 지원하지 않는 웹뷰에서는 기기 키보드 받아쓰기 또는 네이티브 어댑터를 사용합니다.

Flutter에서는 [SignInputActions](../sign/embedded/lib/src/sign_input_actions.dart)를 기존 TextField와 같은 컨트롤러에 연결합니다. 수어와 받아쓰기 콜백은 확인한 문자열 또는 취소 시 null을 반환합니다.

```dart
Column(children: [
  TextField(controller: message),
  SignInputActions(
    controller: message,
    locale: 'ko-KR',
    onSign: showReviewedSign,
    onDictate: () => voice.dictate('ko-KR'),
    onSpeak: (text) => voice.speak(text, 'ko-KR'),
  ),
])
```

[Flutter 샘플](../sample/embedded/flutter_app/lib/main.dart)은 수어 입력을 눌러 스트림을 시작하고 확정 결과가 오면 다시 눌러 후보를 검토합니다. 기본 데모 좌표는 메시지에 넣지 않습니다. 실제 통합에서는 `PlatformSampleGallery(createSource: ...)`에 새 카메라 소스를 만드는 함수를 주입합니다. [MediaPipeLandmarkFrameSource](../sign/embedded/lib/src/mediapipe_landmark_frame_source.dart)는 호스트가 제공하는 추출기를 사용합니다. [음성 서비스 예제](../sample/embedded/flutter_app/lib/samples/voice_input.dart)는 speech_to_text와 flutter_tts를 사용합니다.

## 5. 다음 검증 순서

1. 동의를 받은 수어 사용자 영상으로 등록에 사용하지 않은 동작과 다른 화자의 동작을 구분해 평가합니다. 오인식, 거절률, 후보 표시까지 걸린 시간을 기록합니다.
2. 얼굴 표정과 상체 움직임이 필요한 표현을 포함한 실제 KSL 체크포인트로 검증합니다. 원문과 보정문에서 부정 표현과 숫자가 유지되는지 확인합니다.
3. iOS와 Android의 권한 거절, 통화 중 마이크 충돌, 앱 전환, 음성 데이터 전송 설정을 각각 확인합니다.
4. TTS 없이 음성을 직접 생성하는 경로는 별도 모델과 동의된 음성 데이터가 필요합니다. 문장 검토와 재생 취소 기능을 유지한 상태로 비교합니다.
