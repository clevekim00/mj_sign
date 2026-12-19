// Camera frames stay in memory while the personal vocabulary panel is mounted.
import { useEffect, useRef, useState, type RefObject } from 'react';
import { classify, describe, type Example, type HandFrame } from '../services/ksl';

type Props = {
  frames: RefObject<HandFrame[] | null>;
  live: boolean;
  canOpenFile: boolean;
  openFile: (file: File, complete: (frames: HandFrame[]) => void) => void;
  onMatch: (word: string) => void;
  display: (text: string) => void;
};

export function KslPractice({ frames: framesRef, live, display, onMatch, canOpenFile, openFile }: Props) {
  const [word, setWord] = useState('');
  const [examples, setExamples] = useState<Example[]>([]);
  const [phase, setPhase] = useState('');
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => {
    if (!live) setPhase('');
    return () => {
      window.clearTimeout(timer.current);
      framesRef.current = null;
    };
  }, [live, framesRef]);

  function complete(captured: HandFrame[], label?: string) {
    const sample = describe(captured);
    framesRef.current = null;
    setPhase('');
    if (!sample) {
      display('손을 충분히 추적하지 못했습니다. 카메라에 손 전체를 보여 주세요.');
    } else if (label) {
      setExamples(previous => [...previous, { word: label, sample }]);
      display('등록 완료 · ' + label);
    } else {
      const match = classify(sample, examples);
      if (match) onMatch(match);
      display(match ? '인식 후보 · ' + match : '등록된 단어와 구별하기 어렵습니다. 다시 시도해 주세요.');
    }
  }

  function videoButton(title: string, disabled: boolean, label?: string) {
    return <label className="pick">{title}
      <input type="file" accept="video/*" aria-label={title} disabled={disabled} onChange={event => {
        const file = event.target.files?.[0];
        if (file) openFile(file, captured => complete(captured, label));
        event.target.value = '';
      }}/>
    </label>;
  }

  function record(label?: string) {
    onMatch('');
    setPhase('1초 뒤 시작합니다. 손을 화면에 맞춰 주세요.');
    timer.current = window.setTimeout(() => {
      framesRef.current = [];
      setPhase('지금 수어로 한 단어를 표현해 주세요.');
      timer.current = window.setTimeout(() => {
        complete(framesRef.current ?? [], label);
      }, 2000);
    }, 1000);
  }

  return <section className="ksl-practice glass-panel">
    <h2 className="font-bold">내 한국수어 단어장 · 실험</h2>
    <p className="text-sm">손동작을 2초씩 등록하세요. 같은 단어를 여러 번 등록할 수 있습니다. 예시는 이 화면에서만 유지됩니다.</p>
    <div className="flex flex-wrap gap-3">
      <input className="rounded-lg p-2 bg-slate-800" aria-label="등록할 단어" maxLength={32}
        value={word} onChange={event => setWord(event.target.value)} placeholder="예) 고맙습니다" />
      <button className="rounded-lg bg-blue-600 px-4 py-2 disabled:opacity-50"
        disabled={!live || !!phase || !word.trim() || examples.length >= 60}
        onClick={() => record(word.trim())}>동작 등록</button>
      <button className="rounded-lg bg-teal-700 px-4 py-2 disabled:opacity-50"
        disabled={!live || !!phase || !examples.length} onClick={() => record()}>단어 인식</button>
    </div>
    {canOpenFile && <>
      <p>단어 하나가 담긴 짧은 영상도 사용할 수 있습니다. 처음 추적된 손 동작을 최대 32프레임까지 비교합니다.</p>
      <div>
        {videoButton('영상으로 등록', !word.trim() || examples.length >= 60, word.trim())}
        {videoButton('영상에서 인식', !examples.length)}
      </div>
    </>}
    <p role="status">{phase || ('등록 예시 ' + examples.length + ' / 60')}</p>
    <div className="flex flex-wrap gap-2">
      {[...new Set(examples.map(item => item.word))].map(label =>
        <button key={label} disabled={!!phase || (!canOpenFile && !live)} aria-label={label + ' 예시 모두 삭제'}
          className="rounded-lg bg-slate-800 px-3 py-2"
          onClick={() => setExamples(examples.filter(item => item.word !== label))}>
          {label} ({examples.filter(item => item.word === label).length}) ×
        </button>)}
    </div>
  </section>;
}
