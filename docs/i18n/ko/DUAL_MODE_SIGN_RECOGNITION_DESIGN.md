# 기기 내 인식과 서버 인식 전환

**한국어** · [English](../en/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [日本語](../ja/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [简体中文](../zh/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [Français](../fr/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [Deutsch](../de/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md) · [Español](../es/DUAL_MODE_SIGN_RECOGNITION_DESIGN.md)

[사용자·개발자 안내서](README.md) · [SignBridge](../../../README_ko.md)

두 모드는 같은 `LandmarkFrame`을 받고 `TranslationResult`를 반환합니다. 이벤트를 먼저 구독한 뒤 시작하고, 구간을 끝내면 최종 결과를 확인한 뒤 종료합니다.

```text
events.listen → start → recognize × N → endSegment → is_final → stop
```

## EmbeddedSignRecognitionEngine

앱에서 모델과 실행 함수를 제공합니다. 네트워크 없이 요청을 순서대로 처리하며 기본 대기 한도는 4개입니다. 데모 결과에는 모의 표시를 유지하세요.

## BackendSignRecognitionEngine

서버 모드는 WebSocket으로 연결합니다. 전환 시 이전 구독과 세션을 닫고 `ValueKey(mode)`로 위젯을 다시 만듭니다. 연결이 끊겼을 때 이전 결과가 입력되지 않는지 확인합니다.

```sh
cd sample/embedded/flutter_app
flutter pub get
flutter run -t lib/dual_mode_main.dart -d chrome
```

[sign_recognition_engine.dart](../../../sign/embedded/lib/src/sign_recognition_engine.dart) · [dual_mode_recognition_sample.dart](../../../sample/embedded/flutter_app/lib/samples/dual_mode_recognition_sample.dart)

[웹·앱 샘플 실행](SAMPLES.md) · [서버와 앱 데모](SIGN_GEMMA_APP_DEMO.md) · [실시간 전송과 오류 복구](SERVER_STREAMING_ARCHITECTURE_AND_PROTOCOL.md)

---

**관련 원문**
[docs/DUAL_MODE_SIGN_RECOGNITION_DESIGN_KO.md](../../../docs/DUAL_MODE_SIGN_RECOGNITION_DESIGN_KO.md) · [sample/embedded/README.md](../../../sample/embedded/README.md) · [blueprint-dual-mode-sign-recognition.md](../../../blueprint-dual-mode-sign-recognition.md)
