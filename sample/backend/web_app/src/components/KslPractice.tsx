import { useUi, type Status } from '../uiLanguage';
// Camera frames stay in memory while the personal vocabulary panel is mounted.
import { useEffect, useRef, useState, type RefObject } from 'react';
import { classify, describe as describeHands, type Example, type HandFrame } from '../services/ksl';

type Props = {
  frames: RefObject<HandFrame[] | null>;
  live: boolean;
  canOpenFile: boolean;
  openFile: (file: File, complete: (frames: HandFrame[]) => void) => void;
  onMatch: (word: string) => void;
  display: (text: Status) => void;
};

export function KslPractice({ frames: framesRef, live, display, onMatch, canOpenFile, openFile }: Props) {
  const { t, describe } = useUi();
  const [word, setWord] = useState('');
  const [examples, setExamples] = useState<Example[]>([]);
  const [phase, setPhase] = useState<Status>('');
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => {
    if (!live) setPhase('');
    return () => {
      window.clearTimeout(timer.current);
      framesRef.current = null;
    };
  }, [live, framesRef]);

  function complete(captured: HandFrame[], label?: string) {
    const sample = describeHands(captured);
    framesRef.current = null;
    setPhase('');
    if (!sample) {
      display('handsMissing');
    } else if (label) {
      setExamples(previous => [...previous, { word: label, sample }]);
      display({key:'saved', value:label});
    } else {
      const match = classify(sample, examples);
      if (match) onMatch(match);
      display(match ? {key:'suggested', value:match} : 'ambiguous');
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
    setPhase('countdown');
    timer.current = window.setTimeout(() => {
      framesRef.current = [];
      setPhase('signNow');
      timer.current = window.setTimeout(() => {
        complete(framesRef.current ?? [], label);
      }, 2000);
    }, 1000);
  }

  return <section className="ksl-practice glass-panel">
    <h2 className="font-bold">{t('practice')}</h2>
    <p className="text-sm">{t('practiceHelp')}</p>
    <div className="flex flex-wrap gap-3">
      <input className="rounded-lg p-2 bg-slate-800" aria-label={t('word')} maxLength={32}
        value={word} onChange={event => setWord(event.target.value)} placeholder={t('example')} />
      <button className="rounded-lg bg-blue-600 px-4 py-2 disabled:opacity-50"
        disabled={!live || !!phase || !word.trim() || examples.length >= 60}
        onClick={() => record(word.trim())}>{t('saveSign')}</button>
      <button className="rounded-lg bg-teal-700 px-4 py-2 disabled:opacity-50"
        disabled={!live || !!phase || !examples.length} onClick={() => record()}>{t('recognize')}</button>
    </div>
    {canOpenFile && <>
      <p>{t('videoHelp')}</p>
      <div>
        {videoButton(t('saveVideo'), !word.trim() || examples.length >= 60, word.trim())}
        {videoButton(t('readVideo'), !examples.length)}
      </div>
    </>}
    <p role="status">{describe(phase) || (t('examples') + ' ' + examples.length + ' / 60')}</p>
    <div className="flex flex-wrap gap-2">
      {[...new Set(examples.map(item => item.word))].map(label =>
        <button key={label} disabled={!!phase || (!canOpenFile && !live)} aria-label={t('deleteAll') + ' · ' + label}
          className="rounded-lg bg-slate-800 px-3 py-2"
          onClick={() => setExamples(examples.filter(item => item.word !== label))}>
          {label} ({examples.filter(item => item.word === label).length}) ×
        </button>)}
    </div>
  </section>;
}
