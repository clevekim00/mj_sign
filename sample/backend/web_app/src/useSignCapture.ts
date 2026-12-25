import type { Status } from './uiLanguage';
// Share the camera, file and bridge lifecycle between the studio and the inline input sample.
import { useEffect, useRef, useState } from 'react';
import { SignBridgeClient, SignMLService } from './services/signService';
import { candidate, type Profile } from './services/input';
import type { HandFrame } from './services/ksl';

export function useSignCapture(local: boolean, profile: Profile) {
  const [live, setLive] = useState(false);
  const [ready, setReady] = useState(false);
  const [fileMode, setFileMode] = useState(false);
  const [status, setStatus] = useState<Status>('choose');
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
        setStatus('hidden');
      }
    }
    document.addEventListener('visibilitychange', hide);
    return () => {
      document.removeEventListener('visibilitychange', hide);
      cleanup.current();
      ml.close();
    };
  }, [ml]);

  function stop(reason: Status = 'stopped') {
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
      setStatus('secure');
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
    setStatus('loading');
    try {
      if (url) {
        screen.src = url;
      } else {
        stream = await navigator.mediaDevices.getUserMedia({video: {facingMode: 'user'}, audio: false});
        if (cancelled) return stream.getTracks().forEach(track => track.stop());
        screen.srcObject = stream;
        stream.getVideoTracks()[0].onended = () => { if (!cancelled) stop('cameraLost'); };
      }
      screen.onerror = () => { if (!cancelled) stop('badVideo'); };
      await ml.init();
      if (cancelled) return;
      if (local) {
        await play();
      } else {
        setStatus('connecting');
        bridge.onError(() => stop('unreachable'));
        bridge.onClose(() => stop('disconnected'));
        bridge.onOpen(() => { void play(); });
        bridge.onResult(event => {
          if (cancelled) return;
          if (event.event_type === 'error') {
            setStatus('recognitionError');
          } else if (event.event_type === 'result' && event.is_final && event.session_id === session) {
            const text = candidate(event, session);
            // Keep the displayed choice stable while later video windows finish.
            if (text) setSuggestions(previous =>
              previous.length >= 60 ? previous : [...previous, text]);
            setStatus(text ? {key:'suggested', value:text} : event.engine_mode === 'mock'
              ? {key:'mock', value:event.text ?? ''} : {key:'unknown', value:event.text ? ' '+event.text : ''});
          }
        });
        bridge.connect(undefined, profile);
      }
    } catch {
      if (!cancelled) stop(!url && !stream
        ? 'cameraFailed'
        : 'modelFailed');
    }

    async function play() {
      try {
        await screen.play();
        if (cancelled) return;
        setReady(!file);
        setStatus(onClip ? 'tracking' : local ? 'practiceReady' : 'streaming');
        screen.onended = () => {
          cancelAnimationFrame(animation);
          if (onClip) return finishClip();
          if (sent) bridge.endSegment(session);
          else stop('noHands');
        };
        animation = requestAnimationFrame(processFrame);
      } catch {
        if (!cancelled) stop('videoError');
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
        stop('trackingError');
      }
    }
  }

  return { live, ready, fileMode, status, setStatus, suggestions, setSuggestion, nextSuggestion,
    video, canvas, frames, start, stop };
}
