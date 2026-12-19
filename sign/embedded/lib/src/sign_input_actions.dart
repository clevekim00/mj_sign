/// Attach sign, dictation and speech actions to a host TextField.
library;

import 'package:flutter/material.dart';

import 'generated/schema/landmark.pb.dart';

String? verifiedSign(TranslationResult result, String sessionId) {
  if (result.sessionId != sessionId ||
      result.engineMode != 'real' ||
      !result.isFinal ||
      !result.confidence.isFinite ||
      result.confidence < 0.6 ||
      result.confidence > 1) {
    return null;
  }
  final text = result.text.trim();
  return text.isEmpty ? null : text;
}

/// Capture callbacks return reviewed text, or null when cancelled.
class SignInputActions extends StatefulWidget {
  const SignInputActions({
    super.key,
    required this.controller,
    required this.onSign,
    required this.onDictate,
    required this.onSpeak,
    this.locale = 'ko-KR',
  });

  final TextEditingController controller;
  final Future<String?> Function() onSign;
  final Future<String?> Function() onDictate;
  final Future<void> Function(String text) onSpeak;
  final String locale;

  @override
  State<SignInputActions> createState() => _SignInputActionsState();
}

class _SignInputActionsState extends State<SignInputActions> {
  bool _busy = false;
  String _status = '';

  Future<void> _run(String label, Future<String?> Function() action) async {
    if (_busy) return;
    final controller = widget.controller;
    final locale = widget.locale;
    setState(() {
      _busy = true;
      _status = '$label 중…';
    });
    try {
      final text = (await action())?.trim();
      if (!mounted) return;
      _status = '';
      if (controller != widget.controller ||
          locale != widget.locale ||
          text == null ||
          text.isEmpty) {
        return;
      }
      final value = controller.value;
      final selection = value.selection;
      final start = selection.isValid ? selection.start : value.text.length;
      final end = selection.isValid ? selection.end : start;
      final before = value.text.substring(0, start);
      final after = value.text.substring(end);
      final separate = !RegExp(r'^(ja|zh)').hasMatch(locale);
      final prefix = separate && RegExp(r'\S$').hasMatch(before) ? ' ' : '';
      final suffix = separate && RegExp(r'^[^\s.,!?]').hasMatch(after)
          ? ' '
          : '';
      final inserted = '$prefix$text$suffix';
      controller.value = TextEditingValue(
        text: '$before$inserted$after',
        selection: TextSelection.collapsed(offset: start + inserted.length),
      );
    } catch (_) {
      _status = '$label 실패 · 권한과 기기 지원 여부를 확인하세요.';
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Wrap(
      crossAxisAlignment: WrapCrossAlignment.center,
      children: [
        IconButton(
          tooltip: '수어 입력',
          icon: const Icon(Icons.sign_language),
          onPressed: _busy ? null : () => _run('수어 입력', widget.onSign),
        ),
        IconButton(
          tooltip: '음성 입력',
          icon: const Icon(Icons.mic),
          onPressed: _busy ? null : () => _run('음성 입력', widget.onDictate),
        ),
        IconButton(
          tooltip: '읽어주기',
          icon: const Icon(Icons.volume_up),
          onPressed: _busy
              ? null
              : () {
                  final text = widget.controller.text.trim();
                  if (text.isEmpty) {
                    setState(() => _status = '먼저 문장을 입력하세요.');
                    return;
                  }
                  _run('읽어주기', () async {
                    await widget.onSpeak(text);
                    return null;
                  });
                },
        ),
        Semantics(liveRegion: true, child: Text(_status)),
      ],
    );
  }
}
