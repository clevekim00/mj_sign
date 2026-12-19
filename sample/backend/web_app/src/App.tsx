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
  const [profile, setProfile] = useState(profiles[0]);
  const [local, setLocal] = useState(true);
  const [listening, setListening] = useState(false);
  const { live, ready, fileMode, status, setStatus, suggestions, setSuggestion, nextSuggestion,
    video, canvas, frames, start, stop } = useSignCapture(local, profile);
  const [message, setMessage] = useState('');
  const [preview, setPreview] = useState<SignSynthesisResult | null>(null);
  const [previewStatus, setPreviewStatus] = useState('');
  const [sending, setSending] = useState(false);
  const field = useRef<HTMLTextAreaElement>(null);

  async function synthesize() {
    setSending(true);
    setPreview(null);
    setPreviewStatus('요청 중…');
    try {
      const {locale, sign_language, model_profile} = profile;
      const host = import.meta.env.VITE_SIGN_BRIDGE_HOST || '127.0.0.1:8080';
      const client = new SignSynthesisHttpClient((location.protocol === 'https:' ? 'https://' : 'http://') + host);
      setPreview(await client.synthesizeText({
        session_id: 't2s-' + crypto.randomUUID(), text: message.trim(), locale, sign_language, model_profile,
      }));
      setPreviewStatus('');
    } catch {
      setPreviewStatus('수어 합성 서버에 연결할 수 없습니다.');
    } finally { setSending(false); }
  }

  return <div className="workspace">
    <header><h1><Activity/> LinguaSign</h1><a href="./input.html" className="sample-link">웹 입력창 샘플 ↗</a></header>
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
              setStatus('수어 입력을 시작하세요.');
            }}>{personal ? '내 한국수어 단어장' : '서버 인식'}</button>)}
        </div>
        <p>{local ? '손 좌표와 등록 예시는 이 화면에서만 사용합니다. 모드를 바꾸면 예시가 지워집니다.'
          : '손 좌표를 서버에 보냅니다. 기본 서버는 모의 응답을 반환합니다.'}</p>
        <div className="stage">
          <video ref={video} hidden={!live} muted playsInline aria-label="수어 영상"/>
          <canvas ref={canvas} hidden={!live} aria-hidden="true"/>
          {!live && <div className="tool-row">
            <button disabled={listening} className="primary" onClick={() => start()}><Camera size={20}/>카메라 시작</button>
            {!local && !listening && <label className="pick"><FileVideo size={20}/>영상 열기
              <input type="file" accept="video/*" aria-label="영상 열기" onChange={event => {
                const file = event.target.files?.[0];
                if (file) void start(file);
                event.target.value = '';
              }}/></label>}
          </div>}
        </div>
        {live && <button onClick={() => stop()}>{fileMode ? '영상 닫기' : '카메라 중지'}</button>}
        {local && <KslPractice frames={frames} live={ready} canOpenFile={!live && !listening} openFile={start} display={setStatus} onMatch={setSuggestion}/>}
        <div className="subtitle" role="status">{status}</div>
      </section>
      <section className="panel compose">
        <div className="tool-row"><h2>메시지</h2>
          <select disabled={live || listening || local || sending} value={profile.locale} aria-label="출력 언어 및 수어"
            onChange={event => {
              setProfile(profiles.find(item => item.locale === event.target.value)!);
              setSuggestion('');
              setPreview(null);
              setStatus('수어 입력을 시작하세요.');
            }}>
            {profiles.map(item => <option key={item.locale} value={item.locale}>{item.label} · {item.sign_language.toUpperCase()}</option>)}
          </select>
        </div>
        <textarea ref={field} lang={profile.locale} aria-label="메시지" placeholder="직접 쓰거나 수어·음성으로 입력하세요."
          value={message} onChange={event => setMessage(event.target.value)} rows={5}/>
        <SignInputTools key={profile.locale} field={field} onChange={setMessage} locale={profile.locale}
          active={live} onToggleSign={() => live ? stop() : start()} suggestion={suggestions[0] ?? ''}
          onListening={setListening} onAccept={nextSuggestion}/>
        {!!suggestions.length && <div className="tool-row">
          <button onClick={nextSuggestion}>후보 건너뛰기</button>
          <span>대기 중 {suggestions.length} / 60</span>
          {suggestions.length >= 60 && <p role="alert">후보가 가득 찼습니다. 새 결과를 받으려면 후보를 정리하세요.</p>}
        </div>}
        <p>후보를 확인한 뒤 입력하세요. 읽어주기는 편집한 문장을 사용합니다. 음성 기능은 기기나 브라우저의 외부 서비스를 이용할 수 있습니다.</p>
        <details><summary>텍스트를 수어로 합성 · 서버 데모</summary>
          <button onClick={synthesize} disabled={sending || !message.trim()}>문장을 서버로 보내기</button>
          <SignSynthesisPreview result={preview} placeholder={previewStatus || '기본 설정은 모의 동작입니다.'}/>
        </details>
      </section>
    </main>
  </div>;
}
