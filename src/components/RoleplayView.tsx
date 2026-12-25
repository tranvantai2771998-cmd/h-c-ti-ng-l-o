import { Mic, Play, RotateCcw, Send, Volume2 } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { SCENARIOS } from '../data/laoPack';
import { closeMic } from '../speech/recorder';
import type {
  ChatMessage,
  DialogueReps,
  DialogueStep,
  DialogueTopic,
  RoleplayScenario,
  RoleplaySuggestion,
  VoiceClip,
} from '../types/laolearn';
import { stopSpeaking } from '../utils/audio';
import { dialogueTurns, NO_REPS, speakTurn, TARGET_REPS } from '../utils/dialogue';
import { revealDetail } from '../utils/scroll';
import { findMatchingSuggestion } from '../utils/match';
import { emojiUrl } from '../utils/emoji';
import { DialogueStage } from './DialogueStage';
import { IllustratedMedia } from './IllustratedMedia';
import { ListenStep } from './ListenStep';
import { OptionGroup } from './OptionGroup';
import { ShadowStep } from './ShadowStep';
import { VoicePractice } from './VoicePractice';

interface RoleplayViewProps {
  showRoman: boolean;
  onPracticeTurn: () => void;
  dialogueReps: Record<string, DialogueReps>;
  onDialogueRep: (scenarioId: string, step: DialogueStep) => void;
}

type LevelBand = 'all' | 'basic' | 'intermediate' | 'advanced';

const LEVEL_BANDS: Array<{ id: LevelBand; label: string }> = [
  { id: 'all', label: 'Tất cả' },
  { id: 'basic', label: 'A0–A1' },
  { id: 'intermediate', label: 'A2–B1' },
  { id: 'advanced', label: 'B2–C1' },
];

const TOPICS: Array<{ id: DialogueTopic | 'all'; label: string }> = [
  { id: 'all', label: 'Mọi chủ đề' },
  { id: 'greeting', label: 'Chào hỏi' },
  { id: 'daily', label: 'Hỏi hằng ngày' },
  { id: 'food', label: 'Ăn uống' },
  { id: 'shopping', label: 'Mua bán' },
  { id: 'travel', label: 'Đi lại' },
  { id: 'appointment', label: 'Lịch hẹn' },
  { id: 'work', label: 'Công việc' },
  { id: 'home', label: 'Nhà cửa' },
  { id: 'health', label: 'Sức khỏe' },
  { id: 'problem', label: 'Xử lý sự cố' },
];

const BAND_LEVELS: Record<LevelBand, string[]> = {
  all: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'],
  basic: ['A0', 'A1'],
  intermediate: ['A2', 'B1'],
  advanced: ['B2', 'C1'],
};

const STEPS: Array<{ id: DialogueStep; label: string }> = [
  { id: 'listen', label: '1. Nghe' },
  { id: 'shadow', label: '2. Nói theo' },
  { id: 'speak', label: '3. Đóng vai' },
];

const HINT_OPTIONS = [
  { value: 'shown', label: 'Có gợi ý' },
  { value: 'hidden', label: 'Tự nhớ' },
];

function filterScenarios(band: LevelBand, topic: DialogueTopic | 'all'): RoleplayScenario[] {
  return SCENARIOS.filter(
    (s) => BAND_LEVELS[band].includes(s.level) && (topic === 'all' || s.topic === topic),
  );
}

function openingMessage(scenario: RoleplayScenario): ChatMessage {
  return {
    id: `${scenario.id}-${Date.now()}`,
    sender: 'bot',
    lao: scenario.botLao,
    phoneticVi: scenario.botPhoneticVi,
    vi: scenario.botVi,
    scene: scenario.botScene,
    action: scenario.botAction,
  };
}

const SECONDARY_BUTTON =
  'inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-[14px] font-semibold hover:border-light-primary dark:hover:border-dark-primary cursor-pointer';

function ScenarioReps({ reps }: { reps: DialogueReps }) {
  const total = reps.listen + reps.shadow + reps.speak;
  if (total === 0) return null;
  const learned = STEPS.every((item) => reps[item.id] >= TARGET_REPS);
  return (
    <span
      className={`font-label text-[12px] font-semibold ${
        learned ? 'text-success dark:text-emerald-400' : 'text-light-primary dark:text-dark-primary'
      }`}
    >
      {learned ? `Đã thuộc · luyện ${total} lần` : `Đã luyện ${total} lần`}
    </span>
  );
}

function ScenarioCover({ scenario, className }: { scenario: RoleplayScenario; className: string }) {
  if (scenario.cover) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#fff1d6] to-[#ffd9b8] ${className}`}
      >
        <img src={emojiUrl(scenario.cover)} alt="" className="w-9 h-9" />
      </div>
    );
  }
  return (
    <IllustratedMedia
      src={scenario.image ?? ''}
      alt={scenario.imageAlt ?? scenario.title}
      fallbackTitle={scenario.title}
      className={className}
    />
  );
}

function playClip(clip: VoiceClip): void {
  void new Audio(clip.url).play();
}

export function RoleplayView({
  showRoman,
  onPracticeTurn,
  dialogueReps,
  onDialogueRep,
}: RoleplayViewProps) {
  const [levelBand, setLevelBand] = useState<LevelBand>('all');
  const [activeScenarioId, setActiveScenarioId] = useState(SCENARIOS[0].id);
  const [topic, setTopic] = useState<DialogueTopic | 'all'>('all');
  const visibleScenarios = filterScenarios(levelBand, topic);
  const scenario = SCENARIOS.find((s) => s.id === activeScenarioId) ?? SCENARIOS[0];

  const [step, setStep] = useState<DialogueStep>('listen');
  const [hints, setHints] = useState('shown');
  const reps = dialogueReps[scenario.id] ?? NO_REPS;
  const turns = dialogueTurns(scenario);
  const countRep = (done: DialogueStep) => onDialogueRep(scenario.id, done);

  const [messages, setMessages] = useState<ChatMessage[]>(() => [openingMessage(scenario)]);
  /** Số lượt người học đã trả lời trong đoạn này. */
  const [turnIndex, setTurnIndex] = useState(0);
  const [practicedLao, setPracticedLao] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState('');
  const nextTurns = scenario.nextTurns ?? [];
  const isMultiTurn = nextTurns.length > 0;
  const totalTurns = nextTurns.length + 1;
  const isFinished = isMultiTurn && turnIndex >= totalTurns;
  const currentSuggestions =
    isMultiTurn && turnIndex > 0 ? nextTurns.slice(turnIndex - 1, turnIndex) : scenario.suggestions;
  const nextScenario =
    visibleScenarios[visibleScenarios.findIndex((s) => s.id === scenario.id) + 1];
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const chatRef = useRef<HTMLElement | null>(null);
  const messagesRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesRef.current?.scrollTo({ top: messagesRef.current.scrollHeight });
  }, [messages]);

  useEffect(() => {
    const nextScenario = SCENARIOS.find((s) => s.id === activeScenarioId) ?? SCENARIOS[0];
    stopSpeaking();
    setStep('listen');
    setHints('shown');
    setMessages([openingMessage(nextScenario)]);
    setTurnIndex(0);
    setPracticedLao(null);
    setFeedback(null);
    setInputValue('');
  }, [activeScenarioId]);

  // Trả micro lại cho máy và ngừng đọc khi rời phần hội thoại
  useEffect(
    () => () => {
      closeMic();
      stopSpeaking();
    },
    [],
  );

  const applyFilter = (band: LevelBand, nextTopic: DialogueTopic | 'all') => {
    setLevelBand(band);
    setTopic(nextTopic);
    const nextList = filterScenarios(band, nextTopic);
    if (nextList.length > 0 && !nextList.some((s) => s.id === activeScenarioId)) {
      setActiveScenarioId(nextList[0].id);
    }
  };

  const playWholeDialogue = async () => {
    for (const msg of messages) {
      if (!(await speakTurn({ ...msg, speaker: msg.sender }))) return;
    }
  };

  const sendTurn = (
    sg: RoleplaySuggestion,
    { feedback: customFeedback, clip }: { feedback?: string; clip?: VoiceClip } = {},
  ) => {
    const stamp = Date.now();
    setMessages((prev) => [
      ...prev,
      {
        id: `u-${stamp}`,
        sender: 'user',
        lao: sg.lao,
        phoneticVi: sg.phoneticVi,
        vi: sg.vi,
        scene: sg.scene,
        action: sg.action,
        clip,
      },
      {
        id: `b-${stamp}`,
        sender: 'bot',
        lao: sg.replyLao,
        phoneticVi: sg.replyPhoneticVi,
        vi: sg.replyVi,
        scene: sg.replyScene,
        action: sg.replyAction,
      },
    ]);
    setFeedback({ ok: true, text: customFeedback ?? 'Phản hồi tự nhiên và đúng ngữ cảnh! +15 XP' });
    setPracticedLao(null);
    const answered = sg.ends ? totalTurns : turnIndex + 1;
    setTurnIndex(answered);
    if (!isMultiTurn || answered >= totalTurns) countRep('speak');
    void speakTurn({ speaker: 'bot', lao: sg.replyLao, scene: sg.replyScene });
    onPracticeTurn();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    const matched = findMatchingSuggestion(trimmed, currentSuggestions);
    if (!matched) {
      setFeedback({
        ok: false,
        text: 'Chưa khớp câu gợi ý nào. App chỉ so với các câu gợi ý bên trên, nên câu của bạn có thể vẫn đúng. Sửa lại rồi gửi thử nhé.',
      });
      return;
    }
    sendTurn(
      { ...matched, lao: trimmed, phoneticVi: '', vi: 'Câu tự nhập của bạn' },
      { feedback: `Khớp với câu gợi ý: ${matched.lao} (+15 XP)` },
    );
    setInputValue('');
  };

  const handleResetChat = () => {
    stopSpeaking();
    setMessages([openingMessage(scenario)]);
    setTurnIndex(0);
    setPracticedLao(null);
    setFeedback(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Scenarios List */}
      <div className="lg:col-span-4 flex flex-col gap-2.5">
        <div
          role="group"
          aria-label="Lọc tình huống hội thoại theo trình độ"
          className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant"
        >
          {LEVEL_BANDS.map((band) => {
            const active = levelBand === band.id;
            return (
              <button
                key={band.id}
                type="button"
                onClick={() => applyFilter(band.id, topic)}
                className={`py-1.5 rounded-lg font-label text-[12px] font-semibold whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                {band.label}
              </button>
            );
          })}
        </div>

        <div role="group" aria-label="Lọc theo chủ đề" className="flex flex-wrap gap-1.5">
          {TOPICS.map((item) => {
            const active = topic === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => applyFilter(levelBand, item.id)}
                className={`px-3 py-1.5 rounded-full border font-label text-[12px] font-semibold whitespace-nowrap cursor-pointer ${
                  active
                    ? 'border-light-primary dark:border-dark-primary bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    : 'border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-light-primary dark:hover:border-dark-primary'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {visibleScenarios.length > 0
            ? `${visibleScenarios.length} đoạn hội thoại`
            : 'Chủ đề này chưa có đoạn nào ở trình độ đang chọn. Chọn "Tất cả" để xem đủ.'}
        </p>

        <div className="flex flex-col gap-2.5 max-h-96 lg:max-h-[46rem] overflow-y-auto pr-1">
          {visibleScenarios.map((sc) => {
            const isActive = sc.id === scenario.id;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  setActiveScenarioId(sc.id);
                  revealDetail(chatRef.current);
                }}
                className={`shrink-0 p-3 rounded-xl border text-left flex items-center gap-3 cursor-pointer ${
                  isActive
                    ? 'border-light-primary dark:border-dark-primary bg-light-primary-container/40 dark:bg-dark-primary-container/25'
                    : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low hover:border-light-primary/60 dark:hover:border-dark-primary/60'
                }`}
              >
                <ScenarioCover
                  scenario={sc}
                  className="w-16 h-12 shrink-0 rounded-lg border border-light-outline-variant/60 dark:border-dark-outline-variant/60"
                />
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-title text-[15px] font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                    {sc.title}
                  </span>
                  <span className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                    {sc.sub}
                  </span>
                  <ScenarioReps reps={dialogueReps[sc.id] ?? NO_REPS} />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Dialogue */}
      <article
        ref={chatRef}
        className="lg:col-span-8 overflow-hidden bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-xl flex flex-col"
      >
        <header className="p-5 sm:px-6 border-b border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-4">
          <div className="flex flex-col gap-0.5">
            <h2 className="font-headline text-[20px] sm:text-[22px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              {scenario.title}
            </h2>
            <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {scenario.context}
            </p>
          </div>
          <div role="group" aria-label="Các bước luyện" className="grid grid-cols-3 gap-2">
            {STEPS.map((item) => {
              const active = step === item.id;
              const reached = reps[item.id] >= TARGET_REPS;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    stopSpeaking();
                    setPracticedLao(null);
                    setStep(item.id);
                  }}
                  className={`p-2.5 rounded-xl border flex flex-col items-center gap-0.5 cursor-pointer ${
                    active
                      ? 'border-light-primary dark:border-dark-primary bg-light-primary-container/40 dark:bg-dark-primary-container/25'
                      : 'border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary/60 dark:hover:border-dark-primary/60'
                  }`}
                >
                  <span className="font-title text-[14px] sm:text-[15px] font-semibold text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                    {item.label}
                  </span>
                  <span
                    className={`font-label text-[12px] ${
                      reached
                        ? 'text-success dark:text-emerald-400'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                  >
                    {reached ? `Đủ · ${reps[item.id]} lần` : `${reps[item.id]}/${TARGET_REPS} lần`}
                  </span>
                </button>
              );
            })}
          </div>
        </header>

        {step === 'listen' && (
          <div className="p-5 sm:p-6">
            <ListenStep
              key={scenario.id}
              scenario={scenario}
              turns={turns}
              showRoman={showRoman}
              onRoundDone={() => countRep('listen')}
            />
          </div>
        )}
        {step === 'shadow' && (
          <div className="p-5 sm:p-6">
            <ShadowStep
              key={scenario.id}
              scenario={scenario}
              turns={turns}
              showRoman={showRoman}
              onRoundDone={() => countRep('shadow')}
            />
          </div>
        )}

        {step === 'speak' && (
          <div className="p-5 sm:p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between gap-3">
              <OptionGroup
                label="Gợi ý câu trả lời"
                options={HINT_OPTIONS}
                value={hints}
                onChange={setHints}
              />
              <button type="button" onClick={handleResetChat} className={SECONDARY_BUTTON}>
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Đặt lại
              </button>
            </div>
            {/* Messages */}
            <div
              ref={messagesRef}
              className="flex flex-col gap-3 min-h-56 max-h-[36rem] overflow-y-auto pr-1"
            >
              {messages.map((msg) => {
                const isBot = msg.sender === 'bot';
                const { clip } = msg;
                return (
                  <div
                    key={msg.id}
                    className={`w-full max-w-sm shrink-0 overflow-hidden rounded-xl ${
                      isBot
                        ? 'self-start bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant'
                        : 'self-end bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    }`}
                  >
                    <DialogueStage
                      setting={scenario.setting}
                      partner={scenario.botScene[0]}
                      turn={{ ...msg, speaker: msg.sender }}
                    />
                    <div className="p-4 flex flex-col gap-1">
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`font-label text-[12px] font-semibold ${
                            isBot ? 'text-light-primary dark:text-dark-primary' : 'opacity-90'
                          }`}
                        >
                          {isBot ? 'Người Lào' : 'Bạn'}
                          {clip?.score !== undefined && ` · giống ${clip.score}%`}
                        </span>
                        <div className="flex items-center gap-3">
                          {clip && (
                            <button
                              type="button"
                              onClick={() => playClip(clip)}
                              className="inline-flex items-center gap-1 font-label text-[12px] font-semibold hover:opacity-80 cursor-pointer"
                            >
                              <Play className="w-4 h-4" aria-hidden="true" />
                              Giọng tôi
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => void speakTurn({ ...msg, speaker: msg.sender })}
                            aria-label="Nghe câu tiếng Lào"
                            className="hover:opacity-80 cursor-pointer"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <p className="font-lao text-[22px] leading-snug">{msg.lao}</p>
                      {showRoman && msg.phoneticVi && (
                        <p className="font-body text-[15px] font-medium italic">{msg.phoneticVi}</p>
                      )}
                      <p className="font-body text-[14px] opacity-85">{msg.vi}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Reply Suggestions & Free Text Input */}
            <div className="pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-3">
              {isFinished ? (
                <div className="flex flex-col gap-3">
                  <p className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                    Bạn đã nói xong cả đoạn này!
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => void playWholeDialogue()}
                      className={SECONDARY_BUTTON}
                    >
                      <Volume2 className="w-4 h-4" aria-hidden="true" />
                      Nghe lại cả đoạn
                    </button>
                    <button type="button" onClick={handleResetChat} className={SECONDARY_BUTTON}>
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      Nói lại từ đầu
                    </button>
                    {hints === 'shown' && (
                      <button
                        type="button"
                        onClick={() => {
                          handleResetChat();
                          setHints('hidden');
                        }}
                        className={SECONDARY_BUTTON}
                      >
                        Nói lại, tự nhớ câu
                      </button>
                    )}
                    {nextScenario && (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveScenarioId(nextScenario.id);
                          chatRef.current?.scrollIntoView({ block: 'start' });
                        }}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[14px] font-semibold hover:opacity-90 cursor-pointer"
                      >
                        Đoạn tiếp: {nextScenario.title}
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <>
                  <span className="font-label text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {isMultiTurn && `Lượt ${turnIndex + 1}/${totalTurns}. `}
                    Chọn một câu để nghe mẫu, thu âm và trả lời (hoặc tự nhập bên dưới):
                  </span>

                  <div className="flex flex-col gap-3">
                    {currentSuggestions.map((sg) => {
                      const isPracticed = practicedLao === sg.lao;
                      const isHidden = hints === 'hidden' && !isPracticed;
                      return (
                        <div
                          key={sg.lao}
                          className={`overflow-hidden rounded-xl border bg-light-surface-container-low dark:bg-dark-surface-container ${
                            isPracticed
                              ? 'border-light-primary dark:border-dark-primary'
                              : 'border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setPracticedLao(isPracticed ? null : sg.lao)}
                            aria-expanded={isPracticed}
                            className="w-full flex items-stretch text-left cursor-pointer"
                          >
                            <DialogueStage
                              setting={scenario.setting}
                              partner={scenario.botScene[0]}
                              turn={{ ...sg, speaker: 'user' }}
                              className="max-w-36 sm:max-w-52 self-center shrink-0"
                            />
                            <span className="flex-1 min-w-0 p-3 flex flex-col gap-0.5">
                              <span className="font-lao text-[19px] leading-snug text-light-on-surface dark:text-dark-on-surface">
                                {isHidden ? 'Tự nhớ câu này, bấm để xem' : sg.lao}
                              </span>
                              {showRoman && !isHidden && (
                                <span className="font-body text-[14px] font-medium italic text-light-primary dark:text-dark-primary">
                                  {sg.phoneticVi}
                                </span>
                              )}
                              <span className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                {sg.vi}
                              </span>
                            </span>
                            <Mic
                              className="w-5 h-5 shrink-0 self-center mr-3 text-light-primary dark:text-dark-primary"
                              aria-hidden="true"
                            />
                          </button>
                          {isPracticed && (
                            <div className="px-4 pb-4">
                              <VoicePractice
                                lao={sg.lao}
                                onSend={(clip) => sendTurn(sg, { clip })}
                              />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Nhập bằng chữ Lào (vd: ຫຼຸດໄດ້ບໍ່)..."
                      className="flex-1 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface px-4 py-2.5 font-body text-[14px] placeholder:text-light-on-surface-variant/70 dark:placeholder:text-dark-on-surface-variant/70"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[14px] font-semibold hover:opacity-90 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Gửi &amp; Kiểm tra</span>
                    </button>
                  </form>
                </>
              )}

              {feedback && (
                <p
                  role="status"
                  className={`font-body text-[13px] font-medium ${
                    feedback.ok
                      ? 'text-success dark:text-emerald-400'
                      : 'text-light-error dark:text-dark-error'
                  }`}
                >
                  {feedback.text}
                </p>
              )}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
