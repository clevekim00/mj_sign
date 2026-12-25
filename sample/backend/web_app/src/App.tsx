import { LanguagePicker } from './components/LanguagePicker';
import { useUi, type Status } from './uiLanguage';
// Camera or local video → hand landmarks → reviewed text → optional speech.
import { useRef, useState } from 'react';
import { Activity, Camera, FileVideo } from 'lucide-react';
import { useSignCapture } from './useSignCapture';
import { SignSynthesisPreview } from './components/SignSynthesisPreview';
import { SignSynthesisHttpClient, type SignSynthesisResult } from './services/signSynthesisService';
import { KslPractice } from './components/KslPractice';
import { SignInputTools } from './components/SignInputTools';
import { profiles } from './services/input';
import './index.css';

export default function App() {
  const { t, describe, lang } = useUi();
  const [profile, setProfile] = useState(profiles[0]);
  const [local, setLocal] = useState(true);
  const [listening, setListening] = useState(false);
  const { live, ready, fileMode, status, setStatus, suggestions, setSuggestion, nextSuggestion,
    video, canvas, frames, start, stop } = useSignCapture(local, profile);
  const [message, setMessage] = useState('');
  const [preview, setPreview] = useState<SignSynthesisResult | null>(null);
  const [previewStatus, setPreviewStatus] = useState<Status>('');
  const [sending, setSending] = useState(false);
  const field = useRef<HTMLTextAreaElement>(null);

  async function synthesize() {
    setSending(true);
    setPreview(null);
    setPreviewStatus('request');
    try {
      const {locale, sign_language, model_profile} = profile;
      const host = import.meta.env.VITE_SIGN_BRIDGE_HOST || '127.0.0.1:8080';
      const client = new SignSynthesisHttpClient((location.protocol === 'https:' ? 'https://' : 'http://') + host);
      setPreview(await client.synthesizeText({
        session_id: 't2s-' + crypto.randomUUID(), text: message.trim(), locale, sign_language, model_profile,
      }));
      setPreviewStatus('');
    } catch {
      setPreviewStatus('synthFail');
    } finally { setSending(false); }
  }

  return <div className="workspace">
    <header><h1><Activity/> LinguaSign</h1><LanguagePicker/><a href={`./input.html?lang=${lang}`} className="sample-link">{t('inputSample')}</a></header>
    <main>
      <section className="panel capture">
        <div className="tool-row">
          {[true, false].map(personal => <button key={String(personal)} disabled={live || listening || sending}
            aria-pressed={local === personal} onClick={() => {
              if (local === personal) return;
              setLocal(personal);
              if (personal) setProfile(profiles[0]);
              setPreview(null);
              setSuggestion('');
              setStatus('begin');
            }}>{personal ? t('vocab') : t('server')}</button>)}
        </div>
        <p>{local ? t('inMemory')
          : t('serverMock')}</p>
        <div className="stage">
          <video ref={video} hidden={!live} muted playsInline aria-label={t('video')}/>
          <canvas ref={canvas} hidden={!live} aria-hidden="true"/>
          {!live && <div className="tool-row">
            <button disabled={listening} className="primary" onClick={() => start()}><Camera size={20}/>{t('startCamera')}</button>
            {!local && !listening && <label className="pick"><FileVideo size={20}/>{t('openVideo')}
              <input type="file" accept="video/*" aria-label={t('openVideo')} onChange={event => {
                const file = event.target.files?.[0];
                if (file) void start(file);
                event.target.value = '';
              }}/></label>}
          </div>}
        </div>
        {live && <button onClick={() => stop()}>{fileMode ? t('closeVideo') : t('stopCamera')}</button>}
        {local && <KslPractice frames={frames} live={ready} canOpenFile={!live && !listening} openFile={start} display={setStatus} onMatch={setSuggestion}/>}
        <div className="subtitle" role="status">{describe(status)}</div>
      </section>
      <section className="panel compose">
        <div className="tool-row"><h2>{t('message')}</h2>
          <select disabled={live || listening || local || sending} value={profile.locale} aria-label={t('output')}
            onChange={event => {
              setProfile(profiles.find(item => item.locale === event.target.value)!);
              setSuggestion('');
              setPreview(null);
              setStatus('begin');
            }}>
            {profiles.map(item => <option key={item.locale} value={item.locale}>{item.label} · {item.sign_language.toUpperCase()}</option>)}
          </select>
        </div>
        <textarea ref={field} lang={profile.locale} aria-label={t('message')} placeholder={t('enter')}
          value={message} onChange={event => setMessage(event.target.value)} rows={5}/>
        <SignInputTools key={profile.locale} field={field} onChange={setMessage} locale={profile.locale}
          active={live} onToggleSign={() => live ? stop() : start()} suggestion={suggestions[0] ?? ''}
          onListening={setListening} onAccept={nextSuggestion}/>
        {!!suggestions.length && <div className="tool-row">
          <button onClick={nextSuggestion}>{t('skip')}</button>
          <span>{t('pending')} {suggestions.length} / 60</span>
          {suggestions.length >= 60 && <p role="alert">{t('queueFull')}</p>}
        </div>}
        <p>{t('review')}</p>
        <details><summary>{t('synth')}</summary>
          <button onClick={synthesize} disabled={sending || !message.trim()}>{t('send')}</button>
          <SignSynthesisPreview result={preview} placeholder={describe(previewStatus) || t('simulated')}/>
        </details>
      </section>
    </main>
  </div>;
}
