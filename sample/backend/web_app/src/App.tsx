// Camera or local video → hand landmarks → reviewed text → optional speech.
import { useEffect, useRef, useState } from 'react';
import { Activity, Camera, FileVideo } from 'lucide-react';
import { SignBridgeClient, SignMLService } from './services/signService';
import { SignSynthesisPreview } from './components/SignSynthesisPreview';
import { SignSynthesisHttpClient, type SignSynthesisResult } from './services/signSynthesisService';
import { KslPractice } from './components/KslPractice';
import { SignInputTools } from './components/SignInputTools';
import { candidate, profiles } from './services/input';
import type { HandFrame } from './services/ksl';
import './index.css';

export default function App() {
  const [profile, setProfile] = useState(profiles[0]);
  const [local, setLocal] = useState(true);
  const [live, setLive] = useState(false);
  const [ready, setReady] = useState(false);
  const [fileMode, setFileMode] = useState(false);
  const [status, setStatus] = useState('수어 입력을 누르거나 영상을 선택하세요.');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [listening, setListening] = useState(false);
  function setSuggestion(text: string) {
    setSuggestions(text ? [text] : []);
  }
  function nextSuggestion() {
    setSuggestions(previous => previous.slice(1));
  }
  const [message, setMessage] = useState('');
  const [preview, setPreview] = useState<SignSynthesisResult | null>(null);
  const [previewStatus, setPreviewStatus] = useState('');
  const [sending, setSending] = useState(false);
  const field = useRef<HTMLTextAreaElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const frames = useRef<HandFrame[] | null>(null);
  const [ml] = useState(() => new SignMLService());
  const [bridge] = useState(() => new SignBridgeClient());
  const cleanup = useRef<() => void>(() => {});

  useEffect(() => {
    function hide() {
      if (document.hidden) {
        cleanup.current();
        setLive(false);
        setReady(false);
        setStatus('화면을 벗어나 영상 입력을 중지했습니다.');
      }
    }
    document.addEventListener('visibilitychange', hide);
    return () => {
      document.removeEventListener('visibilitychange', hide);
      cleanup.current();
      ml.close();
    };
  }, [ml]);

  function stop(reason = '입력을 중지했습니다.') {
    cleanup.current();
    setReady(false);
    setLive(false);
    setFileMode(false);
    setStatus(reason);
  }

  async function start(file?: File, onClip?: (captured: HandFrame[]) => void) {
    const clip: HandFrame[] = [];
    function finishClip() {
      stop();
      onClip?.(clip);
    }
    cleanup.current();
    const screen = video.current!;
    const overlay = canvas.current!;
    const session = 'web-' + crypto.randomUUID();
    let cancelled = false;
    let stream: MediaStream | undefined;
    let animation = 0;
    let lastFrame = -Infinity;
    let sent = false;
    const url = file && URL.createObjectURL(file);
    cleanup.current = () => {
      cancelled = true;
      cancelAnimationFrame(animation);
      bridge.disconnect();
      stream?.getTracks().forEach(track => track.stop());
      screen.onended = screen.onerror = null;
      screen.pause();
      screen.srcObject = null;
      screen.removeAttribute('src');
      screen.load();
      if (url) URL.revokeObjectURL(url);
      frames.current = null;
      overlay.width = 0;
      cleanup.current = () => {};
    };
    setLive(true);
    setFileMode(!!file);
    setSuggestion('');
    setStatus('영상과 손 추적 모델을 준비하고 있습니다…');
    try {
      if (url) {
        screen.src = url;
      } else {
        stream = await navigator.mediaDevices.getUserMedia({video: {facingMode: 'user'}, audio: false});
        if (cancelled) return stream.getTracks().forEach(track => track.stop());
        screen.srcObject = stream;
        stream.getVideoTracks()[0].onended = () => { if (!cancelled) stop('카메라 연결이 끊어졌습니다.'); };
      }
      screen.onerror = () => { if (!cancelled) stop('이 영상을 재생할 수 없습니다.'); };
      await ml.init();
      if (cancelled) return;
      if (local) {
        await play();
      } else {
        setStatus('SignBridge에 연결하고 있습니다…');
        bridge.onError(() => stop('서버에 연결할 수 없습니다. 주소와 서버 상태를 확인하세요.'));
        bridge.onClose(() => stop('서버 연결이 종료되었습니다.'));
        bridge.onOpen(() => { void play(); });
        bridge.onResult(event => {
          if (cancelled) return;
          if (event.event_type === 'error') {
            setStatus(event.status_text || event.text || '서버 인식 오류');
          } else if (event.event_type === 'result' && event.is_final && event.session_id === session) {
            const text = candidate(event, session);
            // Keep the displayed choice stable while later video windows finish.
            if (text) setSuggestions(previous =>
              previous.length >= 60 ? previous : [...previous, text]);
            setStatus(text ? '인식 후보 · ' + text : event.engine_mode === 'mock'
              ? '모의 응답 · ' + event.text : '인식 결과를 확인할 수 없습니다. ' + (event.text ?? ''));
          }
        });
        bridge.connect(undefined, profile);
      }
    } catch {
      if (!cancelled) stop('시작하지 못했습니다. 카메라 권한, HTTPS 및 모델 다운로드를 확인하세요.');
    }

    async function play() {
      try {
        await screen.play();
        if (cancelled) return;
        setReady(!file);
        setStatus(onClip ? '영상에서 손을 추적하고 있습니다…' : local ? '단어를 등록하거나 인식하세요.' : '손 좌표를 서버로 전송합니다.');
        screen.onended = () => {
          cancelAnimationFrame(animation);
          if (onClip) return finishClip();
          if (sent) bridge.endSegment(session);
          else stop('영상에서 손을 찾지 못했습니다.');
        };
        animation = requestAnimationFrame(processFrame);
      } catch {
        if (!cancelled) stop('영상 재생에 실패했습니다.');
      }
    }

    function processFrame(now: number) {
      if (cancelled || screen.ended) return;
      animation = requestAnimationFrame(processFrame);
      if (screen.readyState < 2 || now - lastFrame < 85) return;
      lastFrame = now;
      try {
        const result = ml.detect(screen, now);
        if (!result) return;
        if (overlay.width !== screen.videoWidth || overlay.height !== screen.videoHeight) {
          overlay.width = screen.videoWidth;
          overlay.height = screen.videoHeight;
        }
        const ctx = overlay.getContext('2d')!;
        ctx.clearRect(0, 0, overlay.width, overlay.height);
        ctx.fillStyle = '#69f5dc';
        if (!result.landmarks.length) return;
        const frame: HandFrame = {left: [], right: []};
        result.landmarks.forEach((hand, index) => {
          const side = result.handednesses[index]?.[0]?.categoryName;
          if (side === 'Left') frame.left = hand;
          else frame.right = hand;
          hand.forEach(point => {
            ctx.beginPath();
            ctx.arc(point.x * overlay.width, point.y * overlay.height, 4, 0, Math.PI * 2);
            ctx.fill();
          });
        });
        if (onClip) {
          clip.push(frame);
          if (clip.length === 32) finishClip();
        } else if (local) {
          if (frames.current && frames.current.length < 32) frames.current.push(frame);
        } else {
          sent = bridge.sendLandmarks(session, [frame]) || sent;
        }
      } catch {
        stop('손 추적에 실패했습니다. 입력을 다시 시작하세요.');
      }
    }
  }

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
    <header><h1><Activity/> LinguaSign</h1><span>SignBridge · 실험 버전</span></header>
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
