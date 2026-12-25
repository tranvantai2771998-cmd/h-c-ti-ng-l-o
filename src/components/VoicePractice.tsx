import { Mic, Play, Send, Square, Volume2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  decodeForScoring,
  describeMicError,
  openMic,
  startRecording,
  type ActiveRecording,
} from '../speech/recorder';
import { scoreSpeech } from '../speech/scoreClient';
import { PASS_SCORE, type SpeechScore } from '../speech/score';
import type { VoiceClip } from '../types/laolearn';
import { hasLaoVoice, speakLao, stopSpeaking } from '../utils/audio';
import { PitchCurve } from './PitchCurve';

const SAMPLE_RATE_SLOW = 0.85;
const MAX_SAMPLE_MS = 25_000;
const MAX_LEARNER_MS = 20_000;

type Phase = 'idle' | 'opening' | 'sample' | 'recording' | 'scoring';

const PHASE_TEXT: Record<Phase, string> = {
  idle: 'Bấm nút micro: nghe câu mẫu trước, rồi đến lượt bạn nói.',
  opening: 'Đang mở micro. Nếu trình duyệt hỏi, hãy chọn Cho phép.',
  sample: 'Đang đọc mẫu. Bạn lắng nghe và giữ yên lặng...',
  recording: 'Đến lượt bạn, nói đi! Nói xong im một chút là tự dừng.',
  scoring: 'Đang chấm điểm...',
};

// Giọng mẫu đã thu qua loa trong lần mở trang này, dùng lại cho các lần nói sau
const sampleClips = new Map<string, Float32Array>();
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Micro nghe luôn giọng mẫu phát ra loa, vì trình duyệt không cho lấy thẳng âm thanh đó. */
async function captureSample(text: string): Promise<void> {
  const recording = startRecording({ maxMs: MAX_SAMPLE_MS, stopOnSilence: false });
  await wait(300);
  const completed = await speakLao(text, SAMPLE_RATE_SLOW);
  await wait(450);
  recording.stop();
  const { blob } = await recording.done;
  const pcm = completed ? await decodeForScoring(blob) : null;
  if (pcm) sampleClips.set(text, pcm);
}

interface VoicePracticeProps {
  lao: string;
  sendLabel?: string;
  skipLabel?: string;
  passedHint?: string;
  onSend: (clip?: VoiceClip) => void;
}

/** Nghe mẫu, thu âm, nghe lại và chấm một câu. Đặt key theo câu để làm mới khi đổi câu. */
export function VoicePractice({
  lao,
  sendLabel = 'Gửi câu này',
  skipLabel = 'Bỏ qua, gửi luôn',
  passedHint = 'Bạn gửi câu này để nghe trả lời nhé.',
  onSend,
}: VoicePracticeProps) {
  const [phase, setPhase] = useState<Phase>('idle');
  const [message, setMessage] = useState('');
  const [score, setScore] = useState<SpeechScore | null>(null);
  const [clipUrl, setClipUrl] = useState('');
  const recordingRef = useRef<ActiveRecording | null>(null);
  const aliveRef = useRef(true);
  const unsentClipRef = useRef('');
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
      recordingRef.current?.stop();
      stopSpeaking();
      if (unsentClipRef.current) URL.revokeObjectURL(unsentClipRef.current);
    };
  }, []);

  const replaceClip = (url: string) => {
    if (unsentClipRef.current) URL.revokeObjectURL(unsentClipRef.current);
    unsentClipRef.current = url;
    setClipUrl(url);
  };

  const send = () => {
    unsentClipRef.current = ''; // từ đây bản thu thuộc về đoạn hội thoại
    onSend(clipUrl ? { url: clipUrl, score: score?.total } : undefined);
  };

  const practice = async () => {
    audioRef.current?.pause();
    setMessage('');
    setScore(null);
    replaceClip('');
    setPhase('opening');
    try {
      await openMic();
    } catch (error) {
      if (!aliveRef.current) return;
      setMessage(describeMicError(error));
      setPhase('idle');
      return;
    }
    if (!aliveRef.current) return;

    const canScore = await hasLaoVoice();
    if (!aliveRef.current) return;
    if (canScore) {
      setPhase('sample');
      if (sampleClips.has(lao)) await speakLao(lao, SAMPLE_RATE_SLOW);
      else await captureSample(lao);
      if (!aliveRef.current) return;
    }

    setPhase('recording');
    const recording = startRecording({ maxMs: MAX_LEARNER_MS, stopOnSilence: true });
    recordingRef.current = recording;
    const { blob, silent } = await recording.done;
    recordingRef.current = null;
    if (!aliveRef.current) return;

    if (silent) {
      setMessage('Micro gần như không có tiếng. Kiểm tra phím tắt micro (F4 trên nhiều máy Lenovo) rồi nói lại.');
      setPhase('idle');
      return;
    }
    replaceClip(URL.createObjectURL(blob));
    if (!canScore) {
      setMessage('Trình duyệt này không có giọng mẫu nên không chấm điểm được. Bạn nghe lại và tự so với phiên âm nhé.');
      setPhase('idle');
      return;
    }

    setPhase('scoring');
    await scoreTake(blob);
    if (aliveRef.current) setPhase('idle');
  };

  const scoreTake = async (blob: Blob) => {
    const sample = sampleClips.get(lao);
    const learner = await decodeForScoring(blob);
    const result =
      sample && learner
        ? await scoreSpeech(lao, sample, learner)
        : { status: sample ? ('error' as const) : ('no-sample' as const) };
    if (!aliveRef.current) return;
    if (result.status === 'ok') {
      setScore(result.score);
    } else if (result.status === 'no-sample') {
      sampleClips.delete(lao);
      setMessage('Micro không nghe được giọng mẫu từ loa nên chưa chấm được. Rút tai nghe, bật loa to lên rồi nói lại nhé.');
    } else if (result.status === 'no-voice') {
      setMessage('Chưa nghe rõ giọng bạn nên chưa chấm được. Nói to và gần máy hơn rồi thử lại nhé.');
    } else {
      setMessage('Chưa chấm được lần này. Bạn vẫn nghe lại được bản thu.');
    }
  };

  const playBoth = async () => {
    await speakLao(lao, SAMPLE_RATE_SLOW);
    if (aliveRef.current) void audioRef.current?.play();
  };

  const busy = phase !== 'idle';
  const passed = score !== null && score.total >= PASS_SCORE;

  return (
    <div className="flex flex-col gap-3 pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={phase === 'recording' ? () => recordingRef.current?.stop() : practice}
          disabled={busy && phase !== 'recording'}
          aria-label={phase === 'recording' ? 'Dừng thu âm' : 'Thu âm giọng của bạn'}
          className={`w-14 h-14 rounded-full inline-flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-wait ${
            phase === 'recording'
              ? 'bg-light-error dark:bg-dark-error text-light-on-error dark:text-dark-on-error animate-pulse'
              : 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90'
          }`}
        >
          {phase === 'recording' ? <Square className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
        </button>
        <p
          role="status"
          className="font-body text-[14px] text-light-on-surface dark:text-dark-on-surface"
        >
          {busy || !clipUrl ? PHASE_TEXT[phase] : 'Bấm micro để nói lại.'}
        </p>
      </div>

      {message && (
        <p role="alert" className="font-body text-[13px] font-medium text-light-secondary dark:text-dark-secondary">
          {message}
        </p>
      )}

      {score && (
        <div className="flex flex-col gap-2">
          <p
            className={`font-headline text-[20px] font-semibold tabular-nums ${
              passed ? 'text-success dark:text-emerald-400' : 'text-light-secondary dark:text-dark-secondary'
            }`}
          >
            Giống {score.total}%{passed ? ' · Đạt' : ` · Cần ${PASS_SCORE}%`}
          </p>
          <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Âm {score.sound}%
            {score.tone !== null && `, ngữ điệu ${score.tone}%`}.{' '}
            {passed
              ? passedHint
              : 'Bạn nghe lại câu mẫu, đọc rõ từng âm rồi thử lần nữa.'}
          </p>
          {score.tone !== null && (
            <PitchCurve sample={score.sampleCurve} learner={score.learnerCurve} />
          )}
        </div>
      )}

      {clipUrl && <audio ref={audioRef} src={clipUrl} className="hidden" />}

      <div className="flex flex-wrap gap-2">
        <PracticeButton onClick={() => void speakLao(lao, 0.75)} disabled={busy} icon={Volume2}>
          Nghe mẫu chậm
        </PracticeButton>
        {clipUrl && (
          <>
            <PracticeButton onClick={() => void audioRef.current?.play()} disabled={busy} icon={Play}>
              Nghe giọng tôi
            </PracticeButton>
            <PracticeButton onClick={() => void playBoth()} disabled={busy} icon={Play}>
              Nghe mẫu rồi giọng tôi
            </PracticeButton>
          </>
        )}
        <PracticeButton
          onClick={send}
          disabled={busy}
          icon={Send}
          primary={passed}
        >
          {passed || (clipUrl && !score) ? sendLabel : skipLabel}
        </PracticeButton>
      </div>
    </div>
  );
}

interface PracticeButtonProps {
  onClick: () => void;
  disabled: boolean;
  icon: typeof Mic;
  primary?: boolean;
  children: string;
}

function PracticeButton({ onClick, disabled, icon: Icon, primary, children }: PracticeButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg font-label text-[13px] font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-default ${
        primary
          ? 'bg-success text-on-success hover:opacity-90'
          : 'border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container'
      }`}
    >
      <Icon className="w-4 h-4" aria-hidden="true" />
      <span>{children}</span>
    </button>
  );
}
