import { Pause, Play, Volume2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { DialogueTurn, RoleplayScenario } from '../types/laolearn';
import { stopSpeaking } from '../utils/audio';
import { speakTurn } from '../utils/dialogue';
import { DialogueStage } from './DialogueStage';
import { OptionGroup } from './OptionGroup';
import { TurnCaption } from './TurnCaption';

const ROUND_OPTIONS = [1, 3, 5].map((n) => ({ value: n, label: `${n} lần` }));
const RATE_OPTIONS = [
  { value: 0.75, label: 'Chậm' },
  { value: 1, label: 'Bình thường' },
];
const GAP_BETWEEN_TURNS_MS = 700;

interface ListenStepProps {
  scenario: RoleplayScenario;
  turns: DialogueTurn[];
  showRoman: boolean;
  onRoundDone: () => void;
}

/** Bước 1: nghe hai người nói chuyện, lặp lại cả đoạn nhiều lần. */
export function ListenStep({ scenario, turns, showRoman, onRoundDone }: ListenStepProps) {
  const [index, setIndex] = useState(0);
  const [round, setRound] = useState(0);
  const [rounds, setRounds] = useState(3);
  const [rate, setRate] = useState(0.75);
  const [status, setStatus] = useState<'idle' | 'playing' | 'done'>('idle');
  const runRef = useRef(0);

  const stop = () => {
    runRef.current += 1;
    stopSpeaking();
    setStatus('idle');
  };

  useEffect(
    () => () => {
      runRef.current += 1;
      stopSpeaking();
    },
    [],
  );

  const play = async () => {
    const run = ++runRef.current;
    setStatus('playing');
    for (let r = 0; r < rounds; r += 1) {
      setRound(r);
      for (let i = 0; i < turns.length; i += 1) {
        setIndex(i);
        const completed = await speakTurn(turns[i], rate);
        if (run !== runRef.current) return;
        if (!completed) {
          setStatus('idle');
          return;
        }
        await new Promise((resolve) => setTimeout(resolve, GAP_BETWEEN_TURNS_MS));
        if (run !== runRef.current) return;
      }
      onRoundDone();
    }
    setStatus('done');
  };

  const playOne = (i: number) => {
    stop();
    setIndex(i);
    void speakTurn(turns[i], rate);
  };

  const playing = status === 'playing';

  return (
    <div className="flex flex-col gap-5">
      <DialogueStage
        setting={scenario.setting}
        partner={scenario.botScene[0]}
        turn={turns[index]}
        className="rounded-xl"
      />
      <TurnCaption turn={turns[index]} showRoman={showRoman} />

      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => (playing ? stop() : void play())}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[15px] font-semibold hover:opacity-90 cursor-pointer"
        >
          {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          {playing ? `Dừng (lần ${round + 1}/${rounds})` : `Nghe cả đoạn ${rounds} lần`}
        </button>
        <OptionGroup
          label="Số lần nghe lặp lại"
          options={ROUND_OPTIONS}
          value={rounds}
          onChange={setRounds}
          disabled={playing}
        />
        <OptionGroup
          label="Tốc độ đọc"
          options={RATE_OPTIONS}
          value={rate}
          onChange={setRate}
          disabled={playing}
        />
      </div>

      {status === 'done' && (
        <p
          role="status"
          className="font-body text-[14px] font-medium text-center text-success dark:text-emerald-400"
        >
          Đã nghe xong {rounds} lần. Nghe quen tai rồi thì sang bước Nói theo nhé.
        </p>
      )}

      <ol className="flex flex-col gap-1.5">
        {turns.map((turn, i) => (
          <li key={turn.lao}>
            <button
              type="button"
              onClick={() => playOne(i)}
              aria-current={i === index}
              className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left cursor-pointer ${
                i === index
                  ? 'border-light-primary dark:border-dark-primary bg-light-primary-container/40 dark:bg-dark-primary-container/25'
                  : 'border-transparent hover:border-light-outline-variant dark:hover:border-dark-outline-variant'
              }`}
            >
              <span className="w-16 shrink-0 font-label text-[12px] font-semibold text-light-primary dark:text-dark-primary">
                {turn.speaker === 'bot' ? 'Người Lào' : 'Bạn'}
              </span>
              <span className="flex-1 min-w-0 flex flex-col text-light-on-surface dark:text-dark-on-surface">
                <span className="font-lao text-[18px] leading-snug">{turn.lao}</span>
                {showRoman && (
                  <span className="font-body text-[14px] italic">{turn.phoneticVi}</span>
                )}
                <span className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {turn.vi}
                </span>
              </span>
              <Volume2
                className="w-4 h-4 shrink-0 text-light-primary dark:text-dark-primary"
                aria-hidden="true"
              />
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
