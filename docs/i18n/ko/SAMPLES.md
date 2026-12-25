# 웹·앱 샘플 실행

**한국어** · [English](../en/SAMPLES.md) · [日本語](../ja/SAMPLES.md) · [简体中文](../zh/SAMPLES.md) · [Français](../fr/SAMPLES.md) · [Deutsch](../de/SAMPLES.md) · [Español](../es/SAMPLES.md)

[사용자·개발자 안내서](README.md) · [SignBridge](../../../README_ko.md)

[핵심 아이디어](CORE_IDEA.md) · [핵심 구조](PROJECT_ARCHITECTURE.md) · [용어 정리](GLOSSARY.md)

[수어 인식 모델 서빙 · KSL / ASL](../../../sample/backend/model_server/sign_video/README.md) · [FastAPI](../../../sample/backend/model_server/sign_video/api.py)

저장소 루트에서 시작합니다. 아래 블록은 각각 새 터미널에서 실행하세요.

## 수어 영상 서버

두 샘플의 화면 언어는 7가지입니다. 화면 언어를 바꿔도 선택한 수어나 음성·서버 설정은 유지됩니다.

영상 서버, 웹 입력창, 스튜디오는 주소의 `lang` 값, 저장한 화면 언어, 브라우저의 선호 언어 목록 순으로 처음 지원하는 언어를 선택합니다. 일치하는 언어가 없으면 영어로 열립니다.

`?lang=ko` · 한국어 · English · 日本語 · 简体中文 · Français · Deutsch · Español

```sh
cd sample/backend/model_server
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements-video.txt
SIGN_VIDEO_PROVIDER=preview python -m uvicorn main:app --host 127.0.0.1 --port 8765 --no-access-log
```

[서버를 시작한 뒤 영상 샘플 열기](http://127.0.0.1:8765/?lang=ko)

미리보기 모드에서는 영상만 검사합니다. 한국수어(KSL)나 미국수어(ASL)를 인식하려면 해당 수어를 지원하는 모델을 연결하세요.

## React · Capacitor

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

[웹 입력창](http://localhost:5173/input.html?lang=ko) · [스튜디오](http://localhost:5173/?lang=ko) · [Vite](../../../sample/backend/web_app/README.md)

자주 쓰는 표현을 누르거나 수어·음성으로 입력한 뒤 복사하거나 읽어 보세요. 음성 입력과 읽어주기의 지원 범위는 브라우저와 기기에 따라 달라집니다.

[InputComposer.tsx](../../../sample/backend/web_app/src/InputComposer.tsx) · `npm run build:input` → `dist/LinguaSign.html`

Node 24에서 테스트합니다. 실제 기기는 빌드 전 `VITE_SIGN_BRIDGE_HOST`에 접속 가능한 호스트와 포트를 지정하고 WSS와 허용 출처를 설정합니다. 복사 후 Android 또는 iOS 프로젝트를 엽니다.

```sh
cd sample/backend/web_app
npm ci
node --test tests/*.mjs
npm run build && npx cap copy
```

## Flutter · PlatformSampleGallery

```sh
cd sample/embedded/flutter_app
flutter pub get
flutter run -d chrome
```

기본 `DemoLandmarkFrameSource`는 샘플 좌표를 보냅니다. 실제 카메라를 연결하려면 `createSource`에 추출기를 주입합니다. 아래 빈 배열을 이미지마다 추출한 프레임으로 교체하고 좌우 반전과 배치 크기를 확인합니다.

```dart
final source = MediaPipeLandmarkFrameSource(
  config: const MediaPipeLandmarkExtractionConfig(
    includeHands: true,
    includePose: true,
    includeFaceContour: true,
    maxFramesPerBatch: 3,
  ),
  extractor: (image, camera, config) async {
    return const MediaPipeLandmarkExtraction(frames: <LandmarkFrame>[]);
  },
);

SlrInputWidget(
  landmarkFrameSource: source,
  disposeLandmarkFrameSource: true,
  onSignRecognized: (text) {},
)
```

## 이전 웹 시뮬레이터

```sh
cd sample/backend/web
python3 -m http.server 8091
```

[localhost:8091](http://localhost:8091) · LandmarkVisualizer · SystemMetrics · TranslationFeed

좌표 표시, 성능 수치와 결과 목록은 모의 데이터입니다.

[기기 내 인식과 서버 인식 전환](DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [수어와 음성으로 메시지 쓰기](SIGN_INPUT_GUIDE.md) · [서버와 앱 데모](SIGN_GEMMA_APP_DEMO.md)

---

**관련 원문**
[sample/README.md](../../../sample/README.md) · [sample/embedded/flutter_app/README.md](../../../sample/embedded/flutter_app/README.md) · [sample/backend/web/README.md](../../../sample/backend/web/README.md) · [sample/backend/web/DETAILED_GUIDE.md](../../../sample/backend/web/DETAILED_GUIDE.md) · [sample/backend/web_app/README.md](../../../sample/backend/web_app/README.md)
