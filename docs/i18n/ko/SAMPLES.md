# 웹·앱 샘플 실행

**한국어** · [English](../en/SAMPLES.md) · [日本語](../ja/SAMPLES.md) · [简体中文](../zh/SAMPLES.md) · [Français](../fr/SAMPLES.md) · [Deutsch](../de/SAMPLES.md) · [Español](../es/SAMPLES.md)

[사용자·개발자 안내서](README.md) · [SignBridge](../../../README_ko.md)

저장소 루트에서 시작합니다. 아래 블록은 각각 새 터미널에서 실행하세요.

## React · Capacitor

```sh
cd sample/backend/web_app
npm ci
npm run dev
```

Vite 주소에서 `/input.html`을 열면 웹 입력창을 시험할 수 있습니다. 자주 쓰는 표현을 누르거나 수어·음성으로 입력한 뒤 복사하거나 읽어 보세요. 상단 언어 선택은 표현 목록과 음성, 서버 인식에 적용됩니다. 화면은 한국어입니다.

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
