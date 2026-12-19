/// Voice services are loaded only after the corresponding button is pressed.
library;

import 'dart:async';
import 'package:flutter_tts/flutter_tts.dart';
import 'package:speech_to_text/speech_to_text.dart';

class VoiceInput {
  final _mic = SpeechToText();
  FlutterTts? _voice;
  Completer<String?>? _pending;
  bool _disposed = false;

  void _finish([String? text]) {
    final pending = _pending;
    if (pending != null && !pending.isCompleted) pending.complete(text);
  }

  Future<String?> dictate(String locale) async {
    if (_disposed || _pending != null) return null;
    final available = await _mic.initialize(
      onStatus: (status) {
        if (status == SpeechToText.doneStatus) _finish();
      },
      onError: (_) => _finish(),
    );
    if (_disposed) return null;
    if (!available) throw StateError('Speech recognition unavailable');
    final pending = _pending = Completer<String?>();
    try {
      await _mic.listen(
        localeId: locale,
        listenFor: const Duration(seconds: 12),
        onResult: (result) {
          if (pending == _pending && result.finalResult) {
            _finish(result.recognizedWords);
          }
        },
      );
      final text = await pending.future.timeout(const Duration(seconds: 16));
      if (text == null || text.trim().isEmpty) throw StateError('No speech');
      return text;
    } finally {
      _pending = null;
      await _mic.cancel();
    }
  }

  Future<void> speak(String text, String locale) async {
    final voice = _voice ??= FlutterTts();
    await voice.awaitSpeakCompletion(true);
    if (_disposed) return;
    await voice.setLanguage(locale);
    if (!_disposed && await voice.speak(text) != 1) {
      throw StateError('Speech unavailable');
    }
  }

  void dispose() {
    _disposed = true;
    if (_pending != null) {
      _finish();
      unawaited(_mic.cancel());
    }
    _voice?.stop();
  }
}
