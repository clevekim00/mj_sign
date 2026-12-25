import { useUi, type Status } from '../uiLanguage';
// Bind to an existing controlled input or textarea without replacing the host form.
import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { Hand, Mic, Volume2, Square, Plus } from 'lucide-react';
import { insertText } from '../services/input';

type Field = HTMLInputElement | HTMLTextAreaElement;
type Recognizer = {
  lang: string;
  start(): void;
  abort(): void;
  onresult: (event: { results: ArrayLike<{isFinal: boolean; 0: {transcript: string}}> }) => void;
  onerror: () => void;
  onend: () => void;
};
type SpeechWindow = Window & {
  SpeechRecognition?: new () => Recognizer;
  webkitSpeechRecognition?: new () => Recognizer;
};

type Props = {
  field: RefObject<Field | null>;
  onChange: (value: string) => void;
  locale: string;
  active: boolean;
  onToggleSign: () => void;
  suggestion: string;
  onAccept: () => void;
  extraActions?: ReactNode;
  signPanel?: boolean;
  onListening?: (active: boolean) => void;
};

export function SignInputTools({field, onChange, locale, active, onToggleSign, suggestion, onAccept, onListening, extraActions, signPanel}: Props) {
  const { t, describe } = useUi();
  const mic = useRef<Recognizer | null>(null);
  const voice = useRef<SpeechSynthesisUtterance | null>(null);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [notice, setNotice] = useState<Status>('');

  useEffect(() => { onListening?.(listening); }, [onListening, listening]);

  useEffect(() => {
    function hide() {
      if (!document.hidden) return;
      const current = mic.current;
      mic.current = null;
      current?.abort();
      setListening(false);
      if (voice.current) {
        voice.current = null;
        window.speechSynthesis.cancel();
        setSpeaking(false);
      }
    }
    document.addEventListener('visibilitychange', hide);
    return () => {
      document.removeEventListener('visibilitychange', hide);
      const current = mic.current;
      mic.current = null;
      current?.abort();
      if (voice.current) {
        voice.current = null;
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  function insert(text: string) {
    const el = field.current;
    if (!el || !text.trim() || el.disabled || el.readOnly) return false;
    const next = insertText(el.value, el.selectionStart ?? el.value.length,
      el.selectionEnd ?? el.value.length, text, locale);
    if (el.maxLength >= 0 && next.text.length > el.maxLength) {
      setNotice('tooLong');
      return false;
    }
    onChange(next.text);
    setNotice('');
    requestAnimationFrame(() => {
      if (field.current === el && el.value === next.text) {
        el.focus();
        el.setSelectionRange(next.cursor, next.cursor);
      }
    });
    return true;
  }

  function dictate() {
    if (mic.current) {
      const previous = mic.current;
      mic.current = null;
      previous.abort();
      setListening(false);
      setNotice('');
      return;
    }
    const api = window as SpeechWindow;
    const Speech = api.SpeechRecognition ?? api.webkitSpeechRecognition;
    if (!Speech) return setNotice('noVoice');
    try {
      const current = new Speech();
      mic.current = current;
      current.lang = locale;
      current.onresult = event => {
        if (mic.current !== current) return;
        const result = event.results[0];
        if (result?.isFinal) {
          mic.current = null;
          setListening(false);
          insert(result[0].transcript);
        }
      };
      current.onerror = () => {
        if (mic.current !== current) return;
        mic.current = null;
        setListening(false);
        setNotice('voiceError');
      };
      current.onend = () => {
        if (mic.current !== current) return;
        mic.current = null;
        setListening(false);
      };
      setNotice('');
      setListening(true);
      current.start();
    } catch {
      mic.current = null;
      setListening(false);
      setNotice('micError');
    }
  }

  function speak() {
    if (voice.current) {
      voice.current = null;
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const text = field.current?.value.trim();
    if (!text) return setNotice('emptySpeech');
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return setNotice('noSpeech');
    try {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = locale;
      voice.current = utterance;
      utterance.onend = utterance.onerror = (event: SpeechSynthesisEvent) => {
        if (voice.current !== utterance) return;
        voice.current = null;
        setSpeaking(false);
        if (event.type === 'error') setNotice('speechError');
      };
      setNotice('');
      setSpeaking(true);
      window.speechSynthesis.speak(utterance);
    } catch {
      voice.current = null;
      setSpeaking(false);
      setNotice('playError');
    }
  }

  return <div className="input-tools">
    {suggestion && <button type="button" className="accept" onClick={() => {
      if (insert(suggestion)) onAccept();
    }}><Plus size={18}/>{t('insert')}{suggestion}</button>}
    <div className="tool-row">
      <button type="button" onClick={() => { setNotice(''); onToggleSign(); }} disabled={listening} aria-pressed={active} aria-expanded={signPanel ? active : undefined}>
        <Hand size={19}/>{active ? (signPanel ? t('collapse') : t('stopSign')) : t('sign')}</button>
      <button type="button" onClick={dictate} disabled={speaking || active} aria-pressed={listening}>
        <Mic size={19}/>{listening ? t('cancelVoice') : t('voice')}</button>
      {extraActions}
      <button type="button" onClick={speak} disabled={listening} aria-pressed={speaking}>
        {speaking ? <Square size={18}/> : <Volume2 size={19}/>}{speaking ? t('stopSpeech') : t('speak')}</button>
    </div>
    <p role="status">{describe(notice) || (listening ? t('listening') : speaking ? t('speaking') : '')}</p>
  </div>;
}
