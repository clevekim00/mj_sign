// Standalone message field with on-demand camera, video, dictation and speech.
import { useEffect, useRef, useState } from 'react';
import {
  AudioLines, Camera, ChevronDown, CircleHelp, Copy, FileVideo, Globe2, Hand,
  Mic, Plus, Square, Trash2, Volume2, X, Zap,
} from 'lucide-react';
import { KslPractice } from './components/KslPractice';
import { SignInputTools } from './components/SignInputTools';
import { insertText, profiles } from './services/input';
import { useSignCapture } from './useSignCapture';
import './inputSample.css';

const expressions: Record<string, string[]> = {
  'ko-KR': ['안녕하세요', '감사합니다', '잠시만요', '도와주세요', '괜찮아요'],
  'en-US': ['Hello', 'Thank you', 'One moment', 'Please help me', 'I’m okay'],
  'ja-JP': ['こんにちは', 'ありがとう', 'ちょっと待ってください', '助けてください', '大丈夫です'],
  'zh-CN': ['你好', '谢谢', '请稍等', '请帮帮我', '没关系'],
  'fr-FR': ['Bonjour', 'Merci', 'Un instant', 'Aidez-moi', 'Ça va'],
  'de-DE': ['Hallo', 'Danke', 'Einen Moment', 'Bitte helfen Sie mir', 'Alles gut'],
  'es-ES': ['Hola', 'Gracias', 'Un momento', 'Ayúdame', 'Estoy bien'],
};

function Greeting() {
  return <svg className="hello" aria-hidden="true" viewBox="0 0 180 120" fill="none">
    <g strokeLinecap="round" strokeLinejoin="round">
      <path fill="#e6ecff" d="M50 94C12 79 31 33 65 25c31-8 67-9 78 18 10 25-9 58-44 62-18 2-33-4-49-11Z"/>
      <g transform="rotate(-19 91 64)" stroke="#20365b" strokeWidth="3.1">
        <path fill="#ffdbab" d="M73 91c-4-10-16-18-19-31l-4-17c-1-8 9-10 12-3l6 16-1-31c0-9 12-10 13-1l2 26 1-35c1-8 13-8 13 1l-1 34 4-28c2-9 13-7 12 2l-3 35 8-9c10-10 18-3 12 5l-8 14c-4 13-9 16-16 24l-31-2Z"/>
        <path d="M105 60c-12 2-19 8-21 15" strokeWidth="2.6"/>
        <path d="M72 99l29 2" stroke="#e4a272" strokeWidth="6"/>
        <path d="M69 89Q69 86 73 86l32 3q4 0 4 4l-1 13q0 3-4 3l-33-2q-4-1-3-5Z" fill="#3966ed"/>
        <circle cx="100" cy="99" r="2.4" fill="white" stroke="none"/>
      </g>
      <path stroke="#4069ee" strokeWidth="3.4" d="M30 55q-2 11 7 21M22 62q0 7 5 13M115 12q9 5 12 16M127 8q6 4 8 11"/>
      <path fill="#ffbb42" d="M42 13q1 10 10 11-9 2-10 11-2-9-11-11 9-1 11-11M149 62q2 13 13 14-11 3-13 14-2-11-13-14 11-1 13-14"/>
      <circle cx="150" cy="40" r="3" fill="#6088fa"/><circle cx="52" cy="97" r="3.5" fill="#6088fa"/>
    </g>
  </svg>;
}

export default function InputSample() {
  const [profile, setProfile] = useState(profiles[0]);
  const [local, setLocal] = useState(true);
  const [message, setMessage] = useState('');
  const [panel, setPanel] = useState(false);
  const [listening, setListening] = useState(false);
  const [notice, setNotice] = useState('');
  const field = useRef<HTMLTextAreaElement>(null);
  const help = useRef<HTMLDialogElement>(null);
  const composer = useRef<HTMLElement>(null);
  const capture = useRef<HTMLElement>(null);
  const {live, ready, status, setStatus, frames, video, canvas, start, stop,
    suggestions, nextSuggestion, setSuggestion, fileMode} = useSignCapture(local, profile);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(''), 3500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const firstSuggestion = suggestions[0];
  useEffect(() => {
    if (firstSuggestion) composer.current?.querySelector('.accept')?.scrollIntoView({block: 'nearest'});
  }, [firstSuggestion]);

  function edit(value: string) {
    setNotice('');
    setMessage(value);
  }

  function addPhrase(phrase: string) {
    const el = field.current!;
    const result = insertText(message, el.selectionStart, el.selectionEnd, phrase, profile.locale);
    if (result.text.length > el.maxLength) return setNotice('500자까지 입력할 수 있습니다.');
    edit(result.text);
    el.focus();
    requestAnimationFrame(() => {
      if (el.value === result.text) el.setSelectionRange(result.cursor, result.cursor);
    });
  }

  async function copy() {
    if (!message.trim()) return setNotice('복사할 메시지를 입력해 주세요.');
    try {
      await navigator.clipboard.writeText(message);
      setNotice('메시지를 복사했습니다.');
    } catch {
      field.current?.select();
      setNotice('선택된 문장을 기기의 복사 기능으로 복사해 주세요.');
    }
  }

  function togglePanel() {
    if (panel) {
      stop();
      setSuggestion('');
      composer.current?.querySelector<HTMLButtonElement>('button[aria-expanded]')?.focus();
    } else {
      setStatus('');
      requestAnimationFrame(() => capture.current?.scrollIntoView({block:'nearest'}));
    }
    setPanel(!panel);
  }

  return <>
    <header>
      <div className="brand"><span><AudioLines size={24} strokeWidth={2.5}/></span>LinguaSign</div>
      <div className="menu">
        <label className="language"><Globe2 size={17}/>{profile.label}<ChevronDown size={14}/>
          <select value={profile.locale} disabled={listening || live} aria-label="음성 및 서버 인식 언어" title="음성 및 서버 인식 언어"
            onChange={event => {
              setProfile(profiles.find(p => p.locale === event.target.value)!);
              setSuggestion('');
              setStatus('');
              setNotice('');
            }}>
            {profiles.map(p => <option key={p.locale} value={p.locale}>{p.label}</option>)}
          </select>
        </label>
        <button onClick={() => help.current?.showModal()} aria-label="사용 방법"><CircleHelp size={19}/><span>사용 방법</span></button>
      </div>
    </header>
    <main onKeyDown={event => {
      if (event.key === 'Escape' && panel && !event.nativeEvent.isComposing) togglePanel();
    }}>
      <section className="intro">
        <Greeting/>
        <h1>무엇을 전하고 싶으세요?</h1>
        <p>직접 쓰거나 수어와 음성으로 메시지를 만들어 보세요.</p>
      </section>
      <section className="composer" aria-label="메시지 작성" ref={composer}>
        <textarea ref={field} lang={profile.locale} maxLength={500} aria-label="메시지"
          placeholder="메시지를 입력하세요…" value={message} onChange={e => edit(e.target.value)}/>
        <div className="meta">
          <span role="status">{notice}</span>
          {message && <button aria-label="메시지 지우기" title="메시지 지우기" onClick={() => {
            edit(''); field.current?.focus();
          }}><Trash2 size={17}/></button>}
          <span>{message.length} / 500</span>
        </div>
        <SignInputTools key={profile.locale} locale={profile.locale} field={field} onChange={edit}
          active={panel} signPanel onToggleSign={togglePanel} onListening={setListening}
          suggestion={firstSuggestion ?? ''} onAccept={nextSuggestion}
          extraActions={<button type="button" title="메시지 복사" aria-label="메시지 복사" onClick={copy}><Copy size={19}/></button>}/>
        {suggestions.length > 0 && <button className="skip" onClick={nextSuggestion}>후보 건너뛰기 ({suggestions.length})</button>}
      </section>
      <section ref={capture} hidden={!panel} className="capture-box" aria-label="수어 입력">
        <div className="bar">
          <strong><Hand size={20}/>수어 입력</strong>
          <button aria-label="수어 입력 닫기" onClick={togglePanel}><X size={20}/></button>
        </div>
        <div className="modes">
          {[true, false].map(personal => <button key={String(personal)} disabled={live}
            aria-pressed={local === personal} onClick={() => {
              if (personal === local) return;
              setLocal(personal); setStatus(''); setSuggestion('');
            }}>{personal ? '내 한국수어 단어장' : '서버 인식 · ' + profile.sign_language.toUpperCase()}</button>)}
        </div>
        <p>{local ? '먼저 한 단어를 등록한 뒤 같은 동작을 해 보세요. 예시는 이 페이지에서만 유지되며 모드를 바꾸면 사라집니다.'
          : '손 좌표를 SignBridge 서버로 보냅니다. 모의 응답은 메시지에 넣을 수 없습니다.'}</p>
        <div className="stage" hidden={!live}>
          <video ref={video} muted playsInline aria-label="수어 영상"/>
          <canvas ref={canvas} aria-hidden="true"/>
        </div>
        <div className="sources">
          {live ? <button onClick={() => stop()}><Square size={16}/>{fileMode ? '영상 닫기' : '카메라 중지'}</button>
            : <button onClick={() => start()}><Camera size={18}/>카메라 시작</button>}
          {!live && !local && <label className="pick"><FileVideo size={18}/>영상 열기
            <input type="file" accept="video/*" aria-label="영상 열기" onChange={event => {
              const file = event.target.files?.[0];
              if (file) void start(file);
              event.target.value = '';
            }}/>
          </label>}
        </div>
        {local && <KslPractice frames={frames} live={ready} canOpenFile={!live && !listening}
          openFile={start} display={setStatus} onMatch={setSuggestion}/>}
        {status && <p className="status" role="status">{status}</p>}
      </section>
      <section className="presets" aria-label="자주 쓰는 표현">
        <h2><Zap size={17} fill="currentColor"/>자주 쓰는 표현</h2>
        <div lang={profile.locale}>{expressions[profile.locale].map(phrase =>
          <button key={phrase} onClick={() => addPhrase(phrase)}><Plus size={15}/>{phrase}</button>
        )}</div>
      </section>
    </main>
    <dialog ref={help} aria-labelledby="help-title">
      <div className="bar"><h2 id="help-title">입력창 사용 방법</h2>
        <button onClick={() => help.current?.close()} aria-label="사용 방법 닫기"><X size={20}/></button>
      </div>
      <strong><Hand size={20}/>수어 입력</strong>
      <p>단어를 적고 카메라에서 ‘동작 등록’을 누르세요. 1초 후부터 2초간 손을 보여 주세요. ‘단어 인식’으로 다시 표현한 뒤 후보를 확인하고 넣으세요. 짧은 영상 두 개로도 시도할 수 있어요.</p>
      <strong><Mic size={20}/>음성 입력</strong>
      <p>상단에서 언어를 선택하고 마이크를 눌러 말하세요. 수어 창이 열려 있다면 먼저 닫아 주세요.</p>
      <strong><Volume2 size={20}/>편집과 읽어주기</strong>
      <p>자주 쓰는 표현과 인식 결과는 커서 위치에 들어가며 선택한 글자를 바꿉니다. 문장을 확인한 후 읽어주기를 눌러 재생하거나 멈추세요.</p>
      <p className="privacy">카메라와 마이크는 버튼을 눌러야 시작됩니다. 손 추적 모델은 처음에 내려받으며 음성 기능은 기기나 브라우저의 외부 서비스를 이용할 수 있습니다.</p>
    </dialog>
  </>;
}
