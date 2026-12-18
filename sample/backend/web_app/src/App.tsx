import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Settings, MessageSquare, Activity, ShieldCheck } from 'lucide-react';
import { SignBridgeClient, SignMLService } from './services/signService';
import { SignSynthesisPreview } from './components/SignSynthesisPreview';
import { SignSynthesisHttpClient, type SignSynthesisResult } from './services/signSynthesisService';
import { KslPractice } from './components/KslPractice';
import type { HandFrame } from './services/ksl';
import './index.css';

const SESSION_ID = `web-${Math.random().toString(36).substr(2, 9)}`;

const App: React.FC = () => {
  const [isLive, setIsLive] = useState(false);
  const [translatedText, setTranslatedText] = useState('수어를 시작해 주세요...');
  const [keywords, setKeywords] = useState<string[]>([]);
  const [bridgeStatus, setBridgeStatus] = useState<'idle' | 'connecting' | 'connected' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [isSignMode, setIsSignMode] = useState(false);
  const [synthesisResult, setSynthesisResult] = useState<SignSynthesisResult | null>(null);
  const [synthesisError, setSynthesisError] = useState('');
  const [isSynthesizing, setIsSynthesizing] = useState(false);

  const [local, setLocal] = useState(false);
  const [cameraReady, setCameraReady] = useState(false);
  const frames = useRef<HandFrame[] | null>(null);
  const generation = useRef(0);
  const lastFrame = useRef(-Infinity);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mlService = useRef(new SignMLService());
  const bridgeClient = useRef(new SignBridgeClient());
  const synthesisClient = useRef(new SignSynthesisHttpClient());
  const isLiveRef = useRef(false);
  const animationFrameRef = useRef<number | null>(null);
  const cameraStreamRef = useRef<MediaStream | null>(null);

  const stopCamera = () => {
    generation.current++;
    isLiveRef.current = false;
    setIsLive(false);
    setCameraReady(false);
    bridgeClient.current.disconnect();
    setBridgeStatus('idle');
    if (animationFrameRef.current !== null) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    cameraStreamRef.current?.getTracks().forEach(track => track.stop());
    cameraStreamRef.current = null;
  };

  useEffect(() => {
    const client = bridgeClient.current;
    bridgeClient.current.onResult((data) => {
      if (!isLiveRef.current) return;
      if (data.event_type === 'error') {
        setTranslatedText(data.status_text || data.text || '서버 인식에 실패했습니다.');
        return;
      }
      if (data.is_final && data.text) {
        if (data.engine_mode === 'mock') {
          setTranslatedText('모의 응답 · ' + data.text);
          return;
        }
        setTranslatedText(data.engine_mode === 'real' ? data.text : '모델 미확인 · ' + data.text);
        setKeywords(prev => [...prev.slice(-4), data.text.split(' ').pop() || '']);
      }
    });

    return () => {
      generation.current++;
      isLiveRef.current = false;
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      cameraStreamRef.current?.getTracks().forEach(track => track.stop());
      client.disconnect();
    };
  }, []);

  const startCamera = async () => {
    const run = ++generation.current;
    try {
      setIsLive(true);
      isLiveRef.current = true;
      if (!local) setBridgeStatus('connecting');

      // 1. Request Camera Permission Immediately (UX First)
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 1280 }, 
          height: { ideal: 720 },
          facingMode: "user"
        } 
      });
      if (run !== generation.current) {
        stream.getTracks().forEach(track => track.stop());
        return;
      }
      cameraStreamRef.current = stream;
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => {
          videoRef.current?.play();
        };
      }

      // 2. Load ML & Connect Bridge in Parallel
      setTranslatedText('인식 엔진 로딩 중...');
      await mlService.current.init();
      if (run !== generation.current) return;
      setCameraReady(true);
      
      bridgeClient.current.onError(() => setBridgeStatus('error'));
      bridgeClient.current.onOpen(() => setBridgeStatus('connected'));
      bridgeClient.current.onClose(() => setBridgeStatus('idle'));
      if (!local) bridgeClient.current.connect();
      setTranslatedText('인식 준비 완료. 수어를 시작하세요.');

      // Start processing loop
      animationFrameRef.current = requestAnimationFrame(processFrame);
      
    } catch (err: any) {
      console.error("Camera Error:", err);
      if (run !== generation.current) return;
      stopCamera();
      setBridgeStatus('error');
      
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        alert("카메라 권한이 거부되었습니다. 브라우저 설정에서 카메라 권한을 허용해 주세요.");
      } else {
        alert(`카메라를 시작할 수 없습니다: ${err.message}\n주의: HTTPS 환경이나 localhost에서만 카메라 접근이 가능합니다.`);
      }
    }
  };

  const processFrame = () => {
    if (!videoRef.current || !canvasRef.current || !isLiveRef.current) return;

    const now = performance.now();
    if (videoRef.current.readyState < 2 || now - lastFrame.current < 80) {
      animationFrameRef.current = requestAnimationFrame(processFrame);
      return;
    }
    lastFrame.current = now;
    const result = mlService.current.detect(videoRef.current, now);
    
    drawLandmarks(result?.landmarks ?? []);
    if (result && result.landmarks.length > 0) {
      
      const frame: HandFrame = { left: [], right: [] };
      result.landmarks.forEach((hand: any[], index: number) => {
        const handedness = result.handednesses?.[index]?.[0]?.categoryName?.toLowerCase();
        if (handedness === 'left') frame.left = hand;
        else frame.right = hand;
      });
      if (local) {
        if (frames.current && frames.current.length < 32) frames.current.push(frame);
      } else {
        bridgeClient.current.sendLandmarks(SESSION_ID, [frame]);
      }
    }

    animationFrameRef.current = requestAnimationFrame(processFrame);
  };

  const drawLandmarks = (landmarks: any[]) => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx || !canvasRef.current) return;

    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    ctx.fillStyle = "#3b82f6";
    
    landmarks.forEach(hand => {
      hand.forEach((point: any) => {
        ctx.beginPath();
        ctx.arc(point.x * canvasRef.current!.width, point.y * canvasRef.current!.height, 3, 0, 2 * Math.PI);
        ctx.fill();
      });
    });
  };

  const synthesizeMessage = async () => {
    const text = message.trim();
    if (!text) return;

    setIsSynthesizing(true);
    setSynthesisError('');
    try {
      const result = await synthesisClient.current.synthesizeText({
        session_id: `${SESSION_ID}-t2s`,
        text,
        locale: 'ko-KR',
        sign_language: 'ksl',
        model_profile: 'sign-gemma-ko',
      });
      setSynthesisResult(result);
    } catch (err: any) {
      setSynthesisError(err?.message ?? String(err));
    } finally {
      setIsSynthesizing(false);
    }
  };

  const SignHandIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={isSignMode ? "text-blue-400 drop-shadow-[0_0_12px_rgba(59,130,246,0.8)]" : "text-text-muted text-opacity-50"}>
      {/* Hybrid Concept: Hand + Camera (Option 5) */}
      <path d="M4 14C4 14 1 14.5 1 12.5C1 10.5 2.5 7.5 5 7C7.5 6.5 10.5 8 10.5 11C10.5 14 9 16 7 17.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 9C12 9 13.5 8 15.5 8C17.5 8 19 9.5 19 11.5V13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      
      {/* Camera Engine Symbol */}
      <rect x="13" y="11" width="8" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M21 12.5L23 11V17L21 15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      
      {/* Dynamic Pulse for Lens */}
      {isSignMode && (
        <motion.circle 
          animate={{ r: [1.5, 2.5, 1.5], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1, repeat: Infinity }}
          cx="17" cy="14" r="1.5" fill="currentColor" 
        />
      )}
      
      <path d="M6.5 11H8.5M10.5 12H12.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.4"/>
    </svg>
  );

  return (
    <div className="gradient-bg flex flex-col items-center p-4 lg:p-8 min-h-screen relative overflow-hidden">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-[-10%] right-[-5%] w-64 h-64 bg-blue-500 rounded-full blur-[120px] opacity-20 pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-5%] w-80 h-80 bg-purple-600 rounded-full blur-[120px] opacity-15 pointer-events-none" />

      {/* Header */}
      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-7xl flex justify-between items-center z-10 mb-6 lg:mb-10"
      >
        <div className="flex items-center gap-4">
          <div className="p-2.5 bg-blue-600 rounded-2xl shadow-xl shadow-blue-500/30">
            <Activity size={26} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tighter glow-text leading-tight">
            Lingua<span className="text-blue-500">Sign</span>
          </h1>
          <p className="text-[10px] text-text-muted font-bold tracking-widest uppercase opacity-60">SignBridge Web Demo</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <motion.div 
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
            className={`flex items-center gap-2 px-4 py-2 glass-panel rounded-full text-[11px] font-bold border ${bridgeStatus === 'connected' ? 'border-green-500/20' : 'border-red-500/20'}`}
          >
            <div className={`w-1.5 h-1.5 rounded-full ${bridgeStatus === 'connected' ? 'bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.5)]' : 'bg-red-400'}`} />
            <span className="text-text-muted">{local ? 'KSL' : 'BRIDGE'}</span>
            <span className={bridgeStatus === 'connected' ? "text-green-400" : "text-red-400"}>
              {local ? '기기 내 인식' : bridgeStatus.toUpperCase()}
            </span>
          </motion.div>
          <button aria-label="설정 열기" className="p-2.5 glass-panel rounded-xl hover:bg-white/10 transition-all active:scale-95">
            <Settings size={20} className="text-text-muted" />
          </button>
        </div>
      </motion.header>

      <main className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 z-10 flex-1">
        
        {/* Camera Section */}
        <motion.section 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="lg:col-span-8 flex flex-col gap-4"
        >
          <div className="ksl-modes">
            {[false, true].map(personal =>
              <button key={String(personal)} disabled={isLive} aria-pressed={local === personal}
                className={`rounded-xl px-4 py-2 ${local === personal ? 'bg-blue-600' : 'bg-slate-800'}`}
                onClick={() => {
                  setLocal(personal);
                  setKeywords([]);
                  setTranslatedText('카메라를 시작해 주세요.');
                }}>{personal ? '내 한국수어 단어장' : '서버 인식'}</button>)}
          </div>
          <div className="ksl-camera relative aspect-video glass-panel overflow-hidden group bg-slate-900/50">
            {!isLive ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">
                <Camera size={64} className="text-text-muted opacity-20" />
                <button 
                  onClick={startCamera}
                  className="px-10 py-4 bg-blue-600 hover:bg-blue-500 rounded-2xl font-bold shadow-xl shadow-blue-600/40 transition-all hover:scale-105 active:scale-95"
                >
                  카메라 시작 (Real-time)
                </button>
                <p className="text-sm text-text-muted">{local ? '카메라 영상과 손 좌표는 기기에서 처리합니다.' : '손 좌표를 SignBridge에 전송합니다.'}</p>
              </div>
            ) : (
              <>
                <video ref={videoRef} className="w-full h-full object-cover grayscale-[0.3]" playsInline muted />
                <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" width={1280} height={720} />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-3 py-1 bg-red-500/80 backdrop-blur rounded-full text-[10px] font-bold uppercase status-pulse">Live</span>
                  <span className="px-3 py-1 bg-black/40 backdrop-blur rounded-full text-[10px] font-medium text-white/80">{local ? '기기 내 처리' : '서버 전송'}</span>
                  <button
                    onClick={stopCamera}
                    className="px-3 py-1 bg-black/60 backdrop-blur rounded-full text-[10px] font-bold text-white"
                  >
                    카메라 중지
                  </button>
                </div>
              </>
            )}
          </div>
          
          {local && <KslPractice frames={frames} live={cameraReady} display={setTranslatedText} />}
          {/* Subtitle Display */}
          <div role="status" aria-live="polite" aria-atomic="true" className="glass-panel p-6 flex items-center gap-6 min-h-[120px] relative overflow-hidden">
             <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500" />
            <div className="p-4 bg-blue-500/10 rounded-2xl">
              <MessageSquare size={32} className="text-blue-500" />
            </div>
            <div className="flex-1">
              <AnimatePresence mode="wait">
                <motion.p 
                  key={translatedText}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-2xl sm:text-3xl font-bold tracking-tight"
                >
                  {translatedText}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </motion.section>

        {/* Analytics Section */}
        <motion.section 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="lg:col-span-4 flex flex-col gap-6"
        >
          <div className="glass-panel p-6 flex-1 flex flex-col bg-white/[0.02]">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-blue-400" />
                <h2 className="font-bold text-lg text-text-main">V2 Insight</h2>
              </div>
              <span className="text-[10px] bg-slate-800 text-text-muted px-2 py-1 rounded">
                {window.location.protocol === 'https:' ? 'WSS ACTIVE' : 'LOCAL WS'}
              </span>
            </div>
            
            <div className="space-y-6">
              <div>
                <div className="text-[11px] uppercase tracking-widest text-text-muted mb-3 font-semibold">Tracked Keywords</div>
                <div className="flex flex-wrap gap-2">
                  {keywords.length > 0 ? keywords.map((kw, i) => (
                    <motion.span 
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      key={`${kw}-${i}`}
                      className="px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-xl text-sm font-medium text-blue-300"
                    >
                      {kw}
                    </motion.span>
                  )) : (
                    <span className="text-sm italic text-slate-600">대기 중...</span>
                  )}
                </div>
              </div>

              <div className="p-5 bg-white/5 border border-white/5 rounded-2xl">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
                  <span className="text-xs font-bold text-purple-400">인식 방식</span>
                </div>
                <p className="text-sm leading-relaxed text-text-muted font-medium">
                  {local ? '등록한 손 모양과 움직임을 비교합니다. 표정과 몸의 자세는 반영하지 않습니다. 모드를 바꾸면 예시가 지워집니다.' : '서버 기본 설정은 모의 응답입니다. 실제 인식에는 별도 모델이 필요합니다.'}
                </p>
              </div>
            </div>

            <div className="mt-auto pt-6 border-t border-white/5">
               <div className="flex justify-between text-xs text-text-muted mb-4">
                 <span>Session ID:</span>
                 <span className="font-mono text-[10px]">{SESSION_ID}</span>
               </div>
              <button aria-label="기록 분석 대시보드 열기" className="w-full py-4 glass-panel hover:bg-white/5 transition-all text-sm font-bold text-blue-400">
                기록 분석 대시보드
              </button>
            </div>
          </div>
          <SignSynthesisPreview
            result={synthesisResult}
            placeholder={synthesisError || '메시지를 입력하고 전송하면 mock T2S motion을 재생합니다.'}
          />
        </motion.section>
      </main>

      {/* Message Input Bar */}
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="w-full max-w-4xl mt-8 z-20"
      >
        <div className="glass-panel p-2 flex items-center gap-3 bg-black/40 border-white/5 shadow-2xl">
          <button aria-label="이전 메시지" className="p-3 text-text-muted hover:text-white transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </button>
          
          <div className="flex-1 relative group">
            <input 
              aria-label="합성할 메시지"
              type="text" 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="메시지 입력" 
              className="w-full bg-white/5 border border-white/5 focus:border-blue-500/30 rounded-2xl py-3.5 pl-6 pr-12 text-sm font-medium transition-all outline-none placeholder:text-text-muted/40"
            />
            <button aria-label="이모지 선택" className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted/40 hover:text-blue-400 transition-colors">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
            </button>
          </div>

          <button 
            onClick={() => setIsSignMode(!isSignMode)}
            aria-label="수어 입력 모드"
            aria-pressed={isSignMode}
            className={`p-3.5 rounded-2xl transition-all duration-300 ${isSignMode ? 'bg-blue-500/20' : 'hover:bg-white/5'}`}
          >
            <SignHandIcon />
          </button>

          <button
            onClick={synthesizeMessage}
            disabled={isSynthesizing || message.trim().length === 0}
            className="p-3.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 rounded-2xl shadow-lg shadow-blue-600/20 transition-all active:scale-95 ml-1"
            title="Text to Sign synthesis"
            aria-label="텍스트를 수어로 합성"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 14-7-1.5 14L11 17l-4 4V11L5 12z"/></svg>
          </button>
        </div>
      </motion.div>

      <footer className="mt-8 py-4 w-full max-w-7xl flex justify-between items-center text-text-muted text-[10px] tracking-widest uppercase z-10 border-t border-white/5">
        <div className="flex gap-4">
          <span>SignBridge 2.0.4-RELEASE</span>
          <span>•</span>
          <span>MediaPipe Tasks Engine</span>
        </div>
        <span>© 2026 LinguaSign Project</span>
      </footer>
    </div>
  );
};

export default App;
