import { CheckCircle2, Eye, EyeOff, Gauge, Volume2 } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { LESSONS } from '../data/laoPack';
import type { CefrLevel, WordSegment } from '../types/laolearn';
import { speakLao } from '../utils/audio';
import { revealDetail } from '../utils/scroll';
import { IllustratedMedia } from './IllustratedMedia';
import { LaoMnemonicArt } from './LaoMnemonicArt';

const LEVEL_FILTERS: Array<{ id: 'all' | CefrLevel; label: string }> = [
  { id: 'all', label: 'Tất cả (A0–C1)' },
  { id: 'A0', label: 'A0 Nhập môn' },
  { id: 'A1', label: 'A1 Sơ cấp' },
  { id: 'A2', label: 'A2 Sơ trung' },
  { id: 'B1', label: 'B1 Trung cấp' },
  { id: 'B2', label: 'B2 Trung cao' },
  { id: 'C1', label: 'C1 Thành thạo' },
];

interface LearnViewProps {
  activeLessonId: string;
  showRoman: boolean;
  completedQuizzes: string[];
  onSelectLesson: (id: string) => void;
  onCompleteQuiz: (lessonId: string) => void;
}

export function LearnView({
  activeLessonId,
  showRoman,
  completedQuizzes,
  onSelectLesson,
  onCompleteQuiz,
}: LearnViewProps) {
  const [levelFilter, setLevelFilter] = useState<'all' | CefrLevel>('all');
  const activeLesson = LESSONS.find((l) => l.id === activeLessonId) ?? LESSONS[0];
  const visibleLessons = useMemo(
    () =>
      levelFilter === 'all'
        ? LESSONS
        : LESSONS.filter((lesson) => lesson.level === levelFilter),
    [levelFilter],
  );
  const [inspectedWord, setInspectedWord] = useState<WordSegment>(
    activeLesson.sentences[0].segments[0],
  );
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [quizState, setQuizState] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [pictureGuessMode, setPictureGuessMode] = useState(false);
  const [revealedSentences, setRevealedSentences] = useState<Record<number, boolean>>({});

  const lessonRef = useRef<HTMLElement | null>(null);

  const isQuizAlreadyCompleted = completedQuizzes.includes(activeLesson.id);

  useEffect(() => {
    setInspectedWord(activeLesson.sentences[0].segments[0]);
    setSelectedOptionIdx(null);
    setQuizState(completedQuizzes.includes(activeLesson.id) ? 'correct' : 'idle');
    setRevealedSentences({});
  }, [activeLesson.id, completedQuizzes, activeLesson.sentences]);

  const handleOptionClick = (idx: number, isCorrect: boolean) => {
    setSelectedOptionIdx(idx);
    if (isCorrect) {
      setQuizState('correct');
      if (!isQuizAlreadyCompleted) {
        onCompleteQuiz(activeLesson.id);
      }
    } else {
      setQuizState('wrong');
    }
  };

  const togglePictureGuessMode = () => {
    setPictureGuessMode((prev) => {
      const next = !prev;
      setRevealedSentences({});
      return next;
    });
  };

  // Trong dữ liệu đáp án đúng luôn đứng đầu, nên xoay thứ tự khác nhau theo từng bài
  const quizShift = activeLesson.order * 2 + Math.floor(activeLesson.order / 3);
  const quizOptions = activeLesson.quiz.options.map(
    (_, idx, all) => all[(idx + quizShift) % all.length],
  );

  const quizHintScene =
    activeLesson.id === 'l3' ? activeLesson.sentences[1] : activeLesson.sentences[0];

  return (
    <div className="flex flex-col gap-6">
      {/* CEFR Level Roadmap Filter (A0 -> C1) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Lọc lộ trình theo trình độ CEFR"
          className="flex flex-wrap items-center gap-1.5"
        >
          {LEVEL_FILTERS.map((lvl) => {
            const isActive = levelFilter === lvl.id;
            const count =
              lvl.id === 'all'
                ? LESSONS.length
                : LESSONS.filter((l) => l.level === lvl.id).length;
            return (
              <button
                key={lvl.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setLevelFilter(lvl.id);
                  if (lvl.id !== 'all') {
                    const firstInLevel = LESSONS.find((l) => l.level === lvl.id);
                    if (firstInLevel && activeLesson.level !== lvl.id) {
                      onSelectLesson(firstInLevel.id);
                    }
                  }
                }}
                className={`px-3 py-1.5 rounded-lg font-label text-[13px] font-semibold whitespace-nowrap tabular-nums cursor-pointer transition-colors ${
                  isActive
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-light-primary dark:hover:border-dark-primary'
                }`}
              >
                {lvl.label} ({count})
              </button>
            );
          })}
        </div>
        <span className="font-label text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
          Hoàn thành {completedQuizzes.length}/{LESSONS.length} bài
        </span>
      </div>

      {/* Lesson Selector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {visibleLessons.map((lesson) => {
          const isActive = lesson.id === activeLesson.id;
          const isCompleted = completedQuizzes.includes(lesson.id);
          const orderLabel = String(lesson.order).padStart(2, '0');
          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => {
                onSelectLesson(lesson.id);
                revealDetail(lessonRef.current);
              }}
              className={`group overflow-hidden rounded-xl border text-left flex flex-col cursor-pointer ${
                isActive
                  ? 'border-light-primary dark:border-dark-primary bg-light-primary-container/35 dark:bg-dark-primary-container/20'
                  : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low hover:border-light-primary/60 dark:hover:border-dark-primary/60'
              }`}
            >
              <IllustratedMedia
                src={lesson.image}
                alt={lesson.imageAlt}
                fallbackTitle={lesson.titleVi}
                eager
                className="w-full aspect-[4/3] border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60"
                imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="p-4 flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2 w-full">
                  <span className="font-label text-[12px] font-semibold text-light-primary dark:text-dark-primary inline-flex items-center gap-1.5 tabular-nums">
                    <span>
                      Bài {orderLabel} · {lesson.level}
                    </span>
                    {isCompleted && (
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-success dark:text-emerald-400"
                        aria-label="Đã hoàn thành bài kiểm tra"
                      />
                    )}
                  </span>
                  <span className="font-lao text-[17px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {lesson.titleLao}
                  </span>
                </div>
                <h3 className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {lesson.titleVi}
                </h3>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Lesson Smart Reader */}
      <article ref={lessonRef} className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-5 sm:p-6 flex flex-col gap-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-light-outline-variant dark:border-dark-outline-variant pb-5">
          <div className="flex flex-col gap-1 min-w-0">
            <span className="font-label text-[12px] font-semibold text-light-primary dark:text-dark-primary">
              Bài {String(activeLesson.order).padStart(2, '0')} · Cấp độ {activeLesson.level} · Tập đọc theo tranh tình huống
            </span>
            <h2 className="font-headline text-[22px] sm:text-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              {activeLesson.titleVi} ({activeLesson.titleLao})
            </h2>
            <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {activeLesson.culturalNote}
            </p>
          </div>

          <button
            type="button"
            onClick={togglePictureGuessMode}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border font-label text-[13px] font-semibold whitespace-nowrap shrink-0 self-start md:self-center cursor-pointer ${
              pictureGuessMode
                ? 'border-light-primary dark:border-dark-primary bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-primary'
            }`}
          >
            {pictureGuessMode ? (
              <EyeOff className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Eye className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{pictureGuessMode ? 'Đang ẩn nghĩa (Đoán qua tranh)' : 'Thử đoán nghĩa qua tranh'}</span>
          </button>
        </div>

        {/* Sentences with Situational / Object Illustrations + Interactive Word Segmentation */}
        <div className="flex flex-col gap-4">
          {activeLesson.sentences.map((sentence, sIdx) => {
            const showVietnamese = !pictureGuessMode || Boolean(revealedSentences[sIdx]);
            return (
              <div
                key={`${activeLesson.id}-s-${sIdx}`}
                className="overflow-hidden rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low grid grid-cols-1 md:grid-cols-12 items-stretch"
              >
                {/* Left Situational / Object Illustration */}
                <div className="md:col-span-4 lg:col-span-4 flex flex-col border-b md:border-b-0 md:border-r border-light-outline-variant/80 dark:border-dark-outline-variant/80 bg-light-surface-container-low/60 dark:bg-dark-surface-container/50">
                  <IllustratedMedia
                    src={sentence.sceneImage}
                    alt={sentence.sceneAlt}
                    fallbackTitle={sentence.sceneHint}
                    eager
                    className="w-full aspect-[4/3] md:h-full md:aspect-auto min-h-40"
                  />
                  <div className="px-3.5 py-2 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
                    <span className="font-label text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant block">
                      {sentence.sceneHint}
                    </span>
                  </div>
                </div>

                {/* Right Interactive Lao Reading Area */}
                <div className="md:col-span-8 lg:col-span-8 p-4 sm:p-5 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-label text-[12px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        Câu 0{sIdx + 1} · Chạm từng từ để nghe &amp; xem giải thích
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => speakLao(sentence.lao, 0.75)}
                          className="px-2.5 py-1.5 rounded-lg bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-label text-[12px] font-semibold hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high cursor-pointer whitespace-nowrap"
                          aria-label="Nghe chậm cả câu"
                        >
                          0.75x
                        </button>
                        <button
                          type="button"
                          onClick={() => speakLao(sentence.lao, 1.0)}
                          className="w-8 h-8 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary inline-flex items-center justify-center hover:opacity-90 cursor-pointer"
                          aria-label="Nghe cả câu"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {sentence.segments.map((seg, wIdx) => {
                        const isSelected =
                          inspectedWord.text === seg.text && inspectedWord.meaning === seg.meaning;
                        return (
                          <button
                            key={`${sIdx}-${wIdx}-${seg.text}`}
                            type="button"
                            onMouseEnter={() => setInspectedWord(seg)}
                            onFocus={() => setInspectedWord(seg)}
                            onClick={() => {
                              setInspectedWord(seg);
                              speakLao(seg.text, 1.0);
                            }}
                            className={`px-3 py-1.5 rounded-lg border flex flex-col items-start cursor-pointer ${
                              isSelected
                                ? 'bg-light-primary-container dark:bg-dark-primary-container border-light-primary dark:border-dark-primary'
                                : 'bg-light-surface-container-low dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-primary-container/60 dark:hover:bg-dark-primary-container/40'
                            }`}
                          >
                            <span className="font-lao text-[25px] sm:text-[27px] leading-[1.45] font-medium text-light-on-surface dark:text-dark-on-surface">
                              {seg.text}
                            </span>
                            {showRoman && (
                              <span className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                {seg.phoneticVi}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Vietnamese Meaning (Visible or Tap-to-Reveal in Picture Guess Mode) */}
                  <div className="pt-3 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex items-center justify-between gap-3">
                    {showVietnamese ? (
                      <p className="font-body text-[15px] font-medium text-light-on-surface dark:text-dark-on-surface">
                        {sentence.vi}
                      </p>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedSentences((prev) => ({ ...prev, [sIdx]: true }))
                        }
                        className="font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary hover:underline cursor-pointer"
                      >
                        Xem nghĩa tiếng Việt để đối chiếu →
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Word Inspector Bar with Visual Memory Cue */}
        <div className="p-4 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5 min-w-0">
            <LaoMnemonicArt
              id={inspectedWord.visualKey ?? 'word-hello'}
              alt={`Hình minh họa gợi nhớ cho từ ${inspectedWord.meaning}`}
              className="w-14 h-14 rounded-xl shrink-0"
            />
            <div className="flex flex-col min-w-0 gap-0.5">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span className="font-lao text-[28px] leading-tight font-semibold text-light-primary dark:text-dark-primary">
                  {inspectedWord.text}
                </span>
                <span className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {inspectedWord.meaning}
                </span>
              </div>
              <span className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Latin: {inspectedWord.latin} · Đọc bồi: {inspectedWord.phoneticVi}
              </span>
              {inspectedWord.mnemonicTip && (
                <span className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Gợi ý nhớ: {inspectedWord.mnemonicTip}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => speakLao(inspectedWord.text, 0.75)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-[12px] font-semibold hover:opacity-90 cursor-pointer whitespace-nowrap"
            >
              <Gauge className="w-4 h-4" aria-hidden="true" />
              <span>0.75x</span>
            </button>
            <button
              type="button"
              onClick={() => speakLao(inspectedWord.text, 1.0)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[12px] font-semibold hover:opacity-90 cursor-pointer whitespace-nowrap"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>1.0x</span>
            </button>
          </div>
        </div>

        {/* Quick Lesson Quiz with Situational Visual Cue */}
        <div className="pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              Kiểm tra nhanh (+20 XP)
            </span>
            {quizState === 'correct' && (
              <span className="font-label text-[13px] font-semibold text-success dark:text-emerald-400">
                {isQuizAlreadyCompleted ? 'Đã hoàn thành bài kiểm tra!' : 'Chính xác! +20 XP'}
              </span>
            )}
            {quizState === 'wrong' && (
              <span className="font-label text-[13px] font-semibold text-light-error dark:text-dark-error">
                Chưa đúng, thử lại nhé!
              </span>
            )}
          </div>

          <div className="flex items-center gap-3.5">
            <IllustratedMedia
              src={quizHintScene.sceneImage}
              alt={quizHintScene.sceneAlt}
              fallbackTitle={activeLesson.titleVi}
              className="w-20 aspect-[4/3] shrink-0 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant"
            />
            <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {activeLesson.quiz.q}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {quizOptions.map((opt, idx) => {
              const isSelected = selectedOptionIdx === idx;
              const isRight = opt.correct && (quizState === 'correct' || isQuizAlreadyCompleted);
              const isWrong = isSelected && !opt.correct;

              return (
                <button
                  key={`${activeLesson.id}-opt-${idx}`}
                  type="button"
                  onClick={() => handleOptionClick(idx, opt.correct)}
                  className={`p-3 rounded-lg border font-lao text-[16px] text-left cursor-pointer ${
                    isRight
                      ? 'border-success bg-success/10 text-light-on-surface dark:text-dark-on-surface'
                      : isWrong
                        ? 'border-light-error dark:border-dark-error bg-light-error-container/50 dark:bg-dark-error-container/40 text-light-on-surface dark:text-dark-on-surface'
                        : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container hover:border-light-primary dark:hover:border-dark-primary text-light-on-surface dark:text-dark-on-surface'
                  }`}
                >
                  {opt.text}
                </button>
              );
            })}
          </div>
        </div>
      </article>
    </div>
  );
}
