import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:slr_input_kit/slr_input_kit.dart';

void main() {
  test('only real, final and in-session results can become text', () {
    final result = TranslationResult(
      sessionId: 's',
      text: ' 반가워요 ',
      engineMode: 'real',
      isFinal: true,
      confidence: .91,
    );
    expect(verifiedSign(result, 's'), '반가워요');
    expect(verifiedSign(result, 'other'), isNull);
    final incomplete = SignGemmaBridgeEvent.fromJson({
      'event_type': 'result',
      'session_id': 's',
      'engine_mode': 'real',
      'confidence': 1,
      'text': 'missing final flag',
    });
    expect(verifiedSign(incomplete.toTranslationResult(), 's'), isNull);
    expect(verifiedSign(result..isFinal = false, 's'), isNull);
    result.isFinal = true;
    expect(verifiedSign(result..engineMode = 'mock', 's'), isNull);
    result.engineMode = 'real';
    expect(verifiedSign(result..confidence = .4, 's'), isNull);
    expect(verifiedSign(result..confidence = double.nan, 's'), isNull);
  });

  testWidgets(
    'sign and dictation edit one field and TTS reads the edited text',
    (tester) async {
      final controller = TextEditingController(text: '오늘 비')
        ..selection = const TextSelection(baseOffset: 3, extentOffset: 4);
      addTearDown(controller.dispose);
      String? spoken;
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: SignInputActions(
              controller: controller,
              onSign: () async => '눈',
              onDictate: () async => '옵니다',
              onSpeak: (text) async {
                spoken = text;
              },
            ),
          ),
        ),
      );
      for (final label in ['수어 입력', '음성 입력', '읽어주기']) {
        await tester.tap(find.byTooltip(label));
        await tester.pumpAndSettle();
      }
      expect(controller.text, '오늘 눈 옵니다');
      expect(spoken, controller.text);
    },
  );
}
