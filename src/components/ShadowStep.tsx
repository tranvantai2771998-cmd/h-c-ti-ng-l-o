import { ChevronLeft, ChevronRight, Mic, Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { DialogueTurn, RoleplayScenario } from '../types/laolearn';
import { stopSpeaking } from '../utils/audio';
import { speakTurn, TARGET_REPS } from '../utils/dialogue';
import { DialogueStage } from './DialogueStage';
import { TurnCaption } from './TurnCaption';
import { VoicePractice } from './VoicePractice';

const SAMPLE_RATE = 0.75;
const MIN_REPEAT_MS = 2500;
// Chừa cho người mới gấp rưỡi thời gian của giọng mẫu
const REPEAT_RATIO = 1.5;

interface ShadowStepProps {
  scenario: RoleplayScenario;
  turns: DialogueTurn[];
  showRoman: boolean;
  onRoundDone: () => void;
}

/** Bước 2: nghe từng câu rồi nói theo, mỗi câu ba lần, trước khi phải tự trả lời. */
export function ShadowStep({ scenario, turns, showRoman, onRoundDone }: ShadowStepProps) {
  const [index, setIndex] = useState(0);
  const [rep, setRep] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'sample' | 'yourTurn' | 'done'>('idle');
  const [recording, setRecording] = useState(false);
  const runRef = useRef(0);
  const finishedRef = useRef(new Set<number>());

  const stop = () => {
    runRef.current += 1;
    stopSpeaking();
    setPhase('idle');
  };

  useEffect(
    () => () => {
      runRef.current += 1;
      stopSpeaking();
    },
    [],
  );

  const markFinished = (i: number) => {
    finishedRef.current.add(i);
    if (finishedRef.current.size < turns.length) return;
    finishedRef.current.clear();
    onRoundDone();
  };

  const play = async (from: number) => {
    const run = ++runRef.current;
    setRecording(false);
    for (let i = from; i < turns.length; i += 1) {
      setIndex(i);
      for (let r = 0; r < TARGET_REPS; r += 1) {
        setRep(r);
        setPhase('sample');
        const startedAt = performance.now();
        const completed = await speakTurn(turns[i], SAMPLE_RATE);
        if (run !== runRef.current) return;
        if (!completed) {
          setPhase('idle');
          return;
        }
        setPhase('yourTurn');
        const sampleMs = performance.now() - startedAt;
        const pause = Math.max(MIN_REPEAT_MS, sampleMs * REPEAT_RATIO);
        await new Promise((resolve) => setTimeout(resolve, pause));
        if (run !== runRef.current) return;
      }
      markFinished(i);
    }
    setPhase('done');
  };

  const goTo = (i: number) => {
    stop();
    setRep(0);
    setIndex(i);
  };

  const toggleRecording = () => {
    stop();
    setRecording((prev) => !prev);
  };

  const finishRecording = () => {
    markFinished(index);
    if (index < turns.length - 1) {
      setIndex(index + 1);
    } else {
      setRecording(false);
      setPhase('done');
    }
  };

  const running = phase === 'sample' || phase === 'yourTurn';
  const status = {
    idle: `Mỗi câu nghe rồi nói theo ${TARGET_REPS} lần, máy tự chuyển câu.`,
    sample: 'Lắng nghe...',
    yourTurn: 'Đến lượt bạn, nói theo đi!',
    done: 'Xong cả đoạn! Làm thêm một lượt, hoặc sang bước Đóng vai.',
  }[phase];
  const navButton =
    'p-3 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface cursor-pointer disabled:opacity-40 disabled:cursor-default';

  return (
    <div className="flex flex-col gap-5">
      <DialogueStage
        setting={scenario.setting}
        partner={scenario.botScene[0]}
        turn={turns[index]}
        className="rounded-xl"
      />
      <TurnCaption turn={turns[index]} showRoman={showRoman} />

      <div className="flex flex-col items-center gap-2">
        <p
          role="status"
          className={`font-title text-[17px] font-semibold text-center ${
            phase === 'yourTurn' || phase === 'done'
              ? 'text-success dark:text-emerald-400'
              : 'text-light-on-surface dark:text-dark-on-surface'
          }`}
        >
          {status}
        </p>
        <p className="font-label text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Câu {index + 1}/{turns.length}
          {running && ` · lần ${rep + 1}/${TARGET_REPS}`}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          disabled={index === 0}
          aria-label="Câu trước"
          className={navButton}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => (running ? stop() : void play(phase === 'done' ? 0 : index))}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[15px] font-semibold hover:opacity-90 cursor-pointer"
        >
          {running ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          {running ? 'Tạm dừng' : phase === 'done' ? 'Nói theo lượt nữa' : 'Bắt đầu nói theo'}
        </button>
        <button
          type="button"
          onClick={() => goTo(index + 1)}
          disabled={index === turns.length - 1}
          aria-label="Câu sau"
          className={navButton}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={toggleRecording}
          aria-expanded={recording}
          className={`${navButton} inline-flex items-center gap-2 font-label text-[14px] font-semibold`}
        >
          <Mic className="w-5 h-5" aria-hidden="true" />
          Thu âm và chấm câu này
        </button>
      </div>

      {recording && (
        <VoicePractice
          key={index}
          lao={turns[index].lao}
          sendLabel="Sang câu tiếp"
          skipLabel="Bỏ qua, sang câu tiếp"
          passedHint="Bạn nói thêm lần nữa cho nhớ, hoặc sang câu tiếp nhé."
          onSend={finishRecording}
        />
      )}
    </div>
  );
}
