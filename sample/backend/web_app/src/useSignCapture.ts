// Share the camera, file and bridge lifecycle between the studio and the inline input sample.
import { useEffect, useRef, useState } from 'react';
import { SignBridgeClient, SignMLService } from './services/signService';
import { candidate, type Profile } from './services/input';
import type { HandFrame } from './services/ksl';

export function useSignCapture(local: boolean, profile: Profile) {
  const [live, setLive] = useState(false);
  const [ready, setReady] = useState(false);
  const [fileMode, setFileMode] = useState(false);
  const [status, setStatus] = useState('수어 입력을 누르거나 영상을 선택하세요.');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  function setSuggestion(text: string) {
    setSuggestions(text ? [text] : []);
  }
  function nextSuggestion() {
    setSuggestions(previous => previous.slice(1));
  }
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
    setReady(false);
    const screen = video.current!;
    const overlay = canvas.current!;
    if (!window.isSecureContext) {
      setStatus('카메라와 영상 입력은 HTTPS 또는 localhost에서 사용할 수 있습니다.');
      return;
    }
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
      if (!cancelled) stop(!url && !stream
        ? '카메라를 열 수 없습니다. 기기 연결과 카메라 권한을 확인해 주세요.'
        : '손 추적 모델을 불러오지 못했습니다. 네트워크 연결을 확인해 주세요.');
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

  return { live, ready, fileMode, status, setStatus, suggestions, setSuggestion, nextSuggestion,
    video, canvas, frames, start, stop };
}
