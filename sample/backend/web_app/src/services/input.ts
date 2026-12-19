// Shared input policy for Web and Capacitor hosts.
export const profiles = [
  ['ko-KR', 'ksl', 'sign-gemma-ko', '한국어'],
  ['en-US', 'asl', 'sign-gemma', 'English'],
  ['ja-JP', 'jsl', 'sign-gemma-ja', '日本語'],
  ['zh-CN', 'csl', 'sign-gemma-zh', '简体中文'],
  ['fr-FR', 'lsf', 'sign-gemma-fr', 'Français'],
  ['de-DE', 'dgs', 'sign-gemma-de', 'Deutsch'],
  ['es-ES', 'lse', 'sign-gemma-es', 'Español'],
].map(([locale, sign_language, model_profile, label]) => ({locale, sign_language, model_profile, label}));

export type Profile = typeof profiles[number];

export function streamQuery({locale, sign_language, model_profile}: Profile) {
  return new URLSearchParams({ locale, sign_language, model_profile,
    protocol_version: 'signbridge-model-v1', stream_protocol_version: 'signbridge-stream-v2' });
}

export type BridgeEvent = {
  event_type: string; session_id: string; engine_mode?: string; is_final?: boolean;
  text?: string; status_text?: string; confidence?: number;
};

export function candidate(event: BridgeEvent, session: string) {
  const score = event.confidence;
  return event.event_type === 'result' && event.is_final === true &&
    event.engine_mode === 'real' && event.session_id === session &&
    typeof score === 'number' && score >= 0.6 && score <= 1 && typeof event.text === 'string'
    ? event.text.trim() : '';
}

export function insertText(value: string, start: number, end: number, input: string, locale: string) {
  const left = value.slice(0, start);
  const right = value.slice(end);
  const separate = !/^(ja|zh)/.test(locale);
  const prefix = separate && /[\p{L}\p{N}.!?]$/u.test(left) ? ' ' : '';
  const suffix = separate && /^[\p{L}\p{N}]/u.test(right) ? ' ' : '';
  const inserted = prefix + input.trim() + suffix;
  return { text: left + inserted + right, cursor: start + inserted.length };
}
