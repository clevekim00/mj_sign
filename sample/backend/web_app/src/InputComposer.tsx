import { LanguagePicker } from './components/LanguagePicker';
import { useUi, type Status } from './uiLanguage';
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
  const { t, describe, lang } = useUi();
  const [profile, setProfile] = useState(() => profiles.find(p => p.locale.startsWith(lang + '-')) ?? profiles[0]);
  const [local, setLocal] = useState(true);
  const [message, setMessage] = useState('');
  const [panel, setPanel] = useState(false);
  const [listening, setListening] = useState(false);
  const [notice, setNotice] = useState<Status>('');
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
    if (result.text.length > el.maxLength) return setNotice('limit');
    edit(result.text);
    el.focus();
    requestAnimationFrame(() => {
      if (el.value === result.text) el.setSelectionRange(result.cursor, result.cursor);
    });
  }

  async function copy() {
    if (!message.trim()) return setNotice('copyEmpty');
    try {
      await navigator.clipboard.writeText(message);
      setNotice('copied');
    } catch {
      field.current?.select();
      setNotice('manualCopy');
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
        <LanguagePicker composer/>
        <label className="language"><Globe2 size={17}/>{t('speechLabel')} · {profile.label}<ChevronDown size={14}/>
          <select value={profile.locale} disabled={listening || live} aria-label={t('profile')} title={t('profile')}
            onChange={event => {
              setProfile(profiles.find(p => p.locale === event.target.value)!);
              setSuggestion('');
              setStatus('');
              setNotice('');
            }}>
            {profiles.map(p => <option key={p.locale} value={p.locale}>{p.label}</option>)}
          </select>
        </label>
        <button onClick={() => help.current?.showModal()} aria-label={t('help')}><CircleHelp size={19}/><span>{t('help')}</span></button>
      </div>
    </header>
    <main onKeyDown={event => {
      if (event.key === 'Escape' && panel && !event.nativeEvent.isComposing) togglePanel();
    }}>
      <section className="intro">
        <Greeting/>
        <h1>{t('intro')}</h1>
        <p>{t('subtitle')}</p>
      </section>
      <section className="composer" aria-label={t('compose')} ref={composer}>
        <textarea ref={field} lang={profile.locale} maxLength={500} aria-label={t('message')}
          placeholder={t('placeholder')} value={message} onChange={e => edit(e.target.value)}/>
        <div className="meta">
          <span role="status">{describe(notice)}</span>
          {message && <button aria-label={t('clear')} title={t('clear')} onClick={() => {
            edit(''); field.current?.focus();
          }}><Trash2 size={17}/></button>}
          <span>{message.length} / 500</span>
        </div>
        <SignInputTools key={profile.locale} locale={profile.locale} field={field} onChange={edit}
          active={panel} signPanel onToggleSign={togglePanel} onListening={setListening}
          suggestion={firstSuggestion ?? ''} onAccept={nextSuggestion}
          extraActions={<button type="button" title={t('copy')} aria-label={t('copy')} onClick={copy}><Copy size={19}/></button>}/>
        {suggestions.length > 0 && <button className="skip" onClick={nextSuggestion}>{t('skip')} ({suggestions.length})</button>}
      </section>
      <section ref={capture} hidden={!panel} className="capture-box" aria-label={t('sign')}>
        <div className="bar">
          <strong><Hand size={20}/>{t('sign')}</strong>
          <button aria-label={t('closePanel')} onClick={togglePanel}><X size={20}/></button>
        </div>
        <div className="modes">
          {[true, false].map(personal => <button key={String(personal)} disabled={live}
            aria-pressed={local === personal} onClick={() => {
              if (personal === local) return;
              setLocal(personal); setStatus(''); setSuggestion('');
            }}>{personal ? t('vocab') : t('serverLabel') + profile.sign_language.toUpperCase()}</button>)}
        </div>
        <p>{local ? t('vocabHelp')
          : t('serverHelp')}</p>
        <div className="stage" hidden={!live}>
          <video ref={video} muted playsInline aria-label={t('video')}/>
          <canvas ref={canvas} aria-hidden="true"/>
        </div>
        <div className="sources">
          {live ? <button onClick={() => stop()}><Square size={16}/>{fileMode ? t('closeVideo') : t('stopCamera')}</button>
            : <button onClick={() => start()}><Camera size={18}/>{t('startCamera')}</button>}
          {!live && !local && <label className="pick"><FileVideo size={18}/>{t('openVideo')}
            <input type="file" accept="video/*" aria-label={t('openVideo')} onChange={event => {
              const file = event.target.files?.[0];
              if (file) void start(file);
              event.target.value = '';
            }}/>
          </label>}
        </div>
        {local && <KslPractice frames={frames} live={ready} canOpenFile={!live && !listening}
          openFile={start} display={setStatus} onMatch={setSuggestion}/>}
        {status && <p className="status" role="status">{describe(status)}</p>}
      </section>
      <section className="presets" aria-label={t('phrases')}>
        <h2><Zap size={17} fill="currentColor"/>{t('phrases')}</h2>
        <div lang={profile.locale}>{expressions[profile.locale].map(phrase =>
          <button key={phrase} onClick={() => addPhrase(phrase)}><Plus size={15}/>{phrase}</button>
        )}</div>
      </section>
    </main>
    <dialog ref={help} aria-labelledby="help-title">
      <div className="bar"><h2 id="help-title">{t('how')}</h2>
        <button onClick={() => help.current?.close()} aria-label={t('closeHelp')}><X size={20}/></button>
      </div>
      <strong><Hand size={20}/>{t('sign')}</strong>
      <p>{t('guideSign')}</p>
      <strong><Mic size={20}/>{t('voice')}</strong>
      <p>{t('guideVoice')}</p>
      <strong><Volume2 size={20}/>{t('editing')}</strong>
      <p>{t('guideEdit')}</p>
      <p className="privacy">{t('privacy')}</p>
    </dialog>
  </>;
}
