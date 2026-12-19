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
  const mic = useRef<Recognizer | null>(null);
  const voice = useRef<SpeechSynthesisUtterance | null>(null);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [notice, setNotice] = useState('');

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
      setNotice('입력 가능한 글자 수를 초과했습니다.');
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
    if (!Speech) return setNotice('이 환경은 음성 입력을 지원하지 않습니다. 기기 키보드의 받아쓰기를 이용해 주세요.');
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
        setNotice('음성을 인식하지 못했습니다. 마이크 권한과 언어 설정을 확인해 주세요.');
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
      setNotice('마이크를 시작할 수 없습니다.');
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
    if (!text) return setNotice('먼저 읽을 문장을 입력해 주세요.');
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return setNotice('이 환경은 읽어주기를 지원하지 않습니다.');
    try {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = locale;
      voice.current = utterance;
      utterance.onend = utterance.onerror = (event: SpeechSynthesisEvent) => {
        if (voice.current !== utterance) return;
        voice.current = null;
        setSpeaking(false);
        if (event.type === 'error') setNotice('음성을 재생할 수 없습니다. 기기의 음성 설정을 확인해 주세요.');
      };
      setNotice('');
      setSpeaking(true);
      window.speechSynthesis.speak(utterance);
    } catch {
      voice.current = null;
      setSpeaking(false);
      setNotice('음성을 재생할 수 없습니다.');
    }
  }

  return <div className="input-tools">
    {suggestion && <button type="button" className="accept" onClick={() => {
      if (insert(suggestion)) onAccept();
    }}><Plus size={18}/>후보 넣기 · {suggestion}</button>}
    <div className="tool-row">
      <button type="button" onClick={() => { setNotice(''); onToggleSign(); }} disabled={listening} aria-pressed={active} aria-expanded={signPanel ? active : undefined}>
        <Hand size={19}/>{active ? (signPanel ? '수어 닫기' : '수어 중지') : '수어 입력'}</button>
      <button type="button" onClick={dictate} disabled={speaking || active} aria-pressed={listening}>
        <Mic size={19}/>{listening ? '듣기 취소' : '음성 입력'}</button>
      {extraActions}
      <button type="button" onClick={speak} disabled={listening} aria-pressed={speaking}>
        {speaking ? <Square size={18}/> : <Volume2 size={19}/>}{speaking ? '재생 중지' : '읽어주기'}</button>
    </div>
    <p role="status">{notice || (listening ? '듣고 있습니다…' : speaking ? '읽고 있습니다…' : '')}</p>
  </div>;
}
