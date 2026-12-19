import 'package:flutter_test/flutter_test.dart';

import 'package:slr_input_kit_example/main.dart';

void main() {
  testWidgets('renders LinguaSign sample gallery', (WidgetTester tester) async {
    await tester.pumpWidget(const SlrInputKitSampleApp());

    expect(find.text('LinguaSign samples'), findsOneWidget);
    expect(find.text('Bridge diagnostics'), findsOneWidget);
    expect(find.text('Model profile'), findsOneWidget);
    expect(find.text('SignGemma T2S / STS'), findsOneWidget);
    expect(find.byTooltip('수어 입력'), findsOneWidget);
    expect(find.byTooltip('음성 입력'), findsOneWidget);
    expect(find.byTooltip('읽어주기'), findsOneWidget);
  });
}
