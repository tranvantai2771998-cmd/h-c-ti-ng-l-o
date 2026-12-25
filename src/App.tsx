import { useEffect, useMemo, useState } from 'react';
import { Header } from './components/Header';
import { LearnView } from './components/LearnView';
import { ProgressView } from './components/ProgressView';
import { RoleplayView } from './components/RoleplayView';
import { ScriptView } from './components/ScriptView';
import { Sidebar } from './components/Sidebar';
import { SrsView } from './components/SrsView';
import { VoiceNotice } from './components/VoiceNotice';
import { VocabView } from './components/VocabView';
import { CONSONANTS } from './data/laoPack';
import { VOCAB_BANK } from './data/vocabBank';
import type { DialogueStep, NavTab, PersistedProgress, SrsCard, VocabWord } from './types/laolearn';
import { getLast7Days, getStreak, toDateKey } from './utils/dates';
import { isDue, scheduleCard, type SrsRating } from './utils/srs';
import { NO_REPS } from './utils/dialogue';
import { getDefaultProgress, loadProgress, saveProgress } from './utils/storage';

function bumpTodayReview(reviewsByDate: PersistedProgress['reviewsByDate']) {
  const today = toDateKey();
  return { ...reviewsByDate, [today]: (reviewsByDate[today] ?? 0) + 1 };
}

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('learn');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [progress, setProgress] = useState<PersistedProgress>(() => loadProgress());

  // Sang ngày mới khi app vẫn mở: tính lại thẻ đến hạn và chuỗi ngày học
  const [today, setToday] = useState(() => toDateKey());
  useEffect(() => {
    const refresh = () => setToday(toDateKey());
    const timer = window.setInterval(refresh, 60_000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (progress.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.darkMode]);

  // Persist progress locally
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const srsDueCount = progress.srsDeck.filter((c) => isDue(c, today)).length;
  const streak = getStreak(progress.reviewsByDate, today);
  const dailyReviews = getLast7Days(progress.reviewsByDate, today);
  const wordsLearned = progress.srsDeck.filter((c) => c.kind !== 'Chữ cái' && c.reps > 0).length;
  const srsFronts = useMemo(
    () => new Set(progress.srsDeck.map((c) => c.front)),
    [progress.srsDeck],
  );
  const masteredConsonantsCount = CONSONANTS.filter((c) =>
    progress.masteredChars.includes(c.id),
  ).length;

  const handleToggleRoman = () => {
    setProgress((prev) => ({ ...prev, showRoman: !prev.showRoman }));
  };

  const handleToggleTheme = () => {
    setProgress((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  };

  const handleSelectLesson = (id: string) => {
    setProgress((prev) => ({ ...prev, activeLessonId: id }));
  };

  const handleCompleteQuiz = (lessonId: string) => {
    setProgress((prev) => {
      if (prev.completedQuizzes.includes(lessonId)) return prev;
      return {
        ...prev,
        xp: prev.xp + 20,
        completedQuizzes: [...prev.completedQuizzes, lessonId],
        reviewsByDate: bumpTodayReview(prev.reviewsByDate),
      };
    });
  };

  const handleToggleMasteredChar = (charId: string) => {
    setProgress((prev) => {
      const exists = prev.masteredChars.includes(charId);
      if (exists) {
        return {
          ...prev,
          xp: Math.max(0, prev.xp - 10),
          masteredChars: prev.masteredChars.filter((id) => id !== charId),
        };
      }
      return {
        ...prev,
        xp: prev.xp + 10,
        masteredChars: [...prev.masteredChars, charId],
        reviewsByDate: bumpTodayReview(prev.reviewsByDate),
      };
    });
  };

  const handleRateSrsCard = (cardId: string, rating: SrsRating) => {
    setProgress((prev) => {
      const card = prev.srsDeck.find((c) => c.id === cardId);
      if (!card) return prev;
      const updated = scheduleCard(card, rating);
      // Thẻ "Quên" vẫn đến hạn hôm nay: đưa xuống cuối để gặp lại sau các thẻ khác.
      const srsDeck =
        rating === 1
          ? [...prev.srsDeck.filter((c) => c.id !== cardId), updated]
          : prev.srsDeck.map((c) => (c.id === cardId ? updated : c));
      return {
        ...prev,
        xp: prev.xp + 5,
        srsDeck,
        reviewsByDate: bumpTodayReview(prev.reviewsByDate),
      };
    });
  };

  const handleAddVocabToSrs = (word: VocabWord) => {
    setProgress((prev) => {
      if (prev.srsDeck.some((c) => c.front === word.lao)) return prev;
      const newCard: SrsCard = {
        id: `vocab-${word.id}`,
        kind: 'Từ vựng',
        level: word.level,
        front: word.lao,
        vi: word.vi,
        phonetic: `${word.latin} • ${word.phoneticVi}`,
        image: word.image,
        imageAlt: word.vi,
        reps: 0,
        interval: 0,
        ef: 2.5,
      };
      return {
        ...prev,
        srsDeck: [...prev.srsDeck, newCard],
      };
    });
  };

  const handleAddManyVocabToSrs = (words: VocabWord[]) => {
    if (words.length === 0) return;
    setProgress((prev) => {
      const existingFronts = new Set(prev.srsDeck.map((c) => c.front));
      const additions: SrsCard[] = [];
      for (const word of words) {
        if (existingFronts.has(word.lao)) continue;
        existingFronts.add(word.lao);
        additions.push({
          id: `vocab-${word.id}`,
          kind: 'Từ vựng',
          level: word.level,
          front: word.lao,
          vi: word.vi,
          phonetic: `${word.latin} • ${word.phoneticVi}`,
          image: word.image,
          imageAlt: word.vi,
          reps: 0,
          interval: 0,
          ef: 2.5,
        });
      }
      if (additions.length === 0) return prev;
      return {
        ...prev,
        srsDeck: [...prev.srsDeck, ...additions],
      };
    });
  };

  const handlePracticeRoleplayTurn = () => {
    setProgress((prev) => ({
      ...prev,
      xp: prev.xp + 15,
      reviewsByDate: bumpTodayReview(prev.reviewsByDate),
    }));
  };

 const handleDialogueRep = (scenarioId: string, step: DialogueStep) => {
    setProgress((prev) => {
      const reps = prev.dialogueReps[scenarioId] ?? NO_REPS;
      return {
        ...prev,
        dialogueReps: { ...prev.dialogueReps, [scenarioId]: { ...reps, [step]: reps[step] + 1 } },
        reviewsByDate: bumpTodayReview(prev.reviewsByDate),
      };
    });
  };

  const handleResetAllProgress = () => {
    const defaults = getDefaultProgress();
    setProgress((prev) => ({
      ...defaults,
      darkMode: prev.darkMode,
      showRoman: prev.showRoman,
    }));
  };

  return (
    <div className="min-h-screen flex bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">
      <Sidebar
        activeTab={activeTab}
        srsDueCount={srsDueCount}
        vocabCount={VOCAB_BANK.length}
        isOpenMobile={mobileMenuOpen}
        onSelectTab={setActiveTab}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          activeTab={activeTab}
          streak={streak}
          xp={progress.xp}
          showRoman={progress.showRoman}
          darkMode={progress.darkMode}
          onToggleRoman={handleToggleRoman}
          onToggleTheme={handleToggleTheme}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6 max-w-5xl w-full mx-auto flex flex-col gap-6">
          <VoiceNotice />

          {activeTab === 'learn' && (
            <LearnView
              activeLessonId={progress.activeLessonId}
              showRoman={progress.showRoman}
              completedQuizzes={progress.completedQuizzes}
              onSelectLesson={handleSelectLesson}
              onCompleteQuiz={handleCompleteQuiz}
            />
          )}

          {activeTab === 'vocab' && (
            <VocabView
              showRoman={progress.showRoman}
              srsFronts={srsFronts}
              onAddToSrs={handleAddVocabToSrs}
              onAddManyToSrs={handleAddManyVocabToSrs}
              onGoToSrs={() => setActiveTab('srs')}
            />
          )}

          {activeTab === 'script' && (
            <ScriptView
              masteredChars={progress.masteredChars}
              darkMode={progress.darkMode}
              onToggleMastered={handleToggleMasteredChar}
            />
          )}

          {activeTab === 'srs' && (
            <SrsView
              deck={progress.srsDeck}
              today={today}
              onRateCard={handleRateSrsCard}
            />
          )}

          {activeTab === 'roleplay' && (
            <RoleplayView
              showRoman={progress.showRoman}
              onPracticeTurn={handlePracticeRoleplayTurn}
              dialogueReps={progress.dialogueReps}
              onDialogueRep={handleDialogueRep}
            />
          )}

          {activeTab === 'progress' && (
            <ProgressView
              streak={streak}
              xp={progress.xp}
              masteredCharsCount={masteredConsonantsCount}
              wordsLearned={wordsLearned}
              dailyReviews={dailyReviews}
              onResetAllProgress={handleResetAllProgress}
            />
          )}
        </main>
      </div>
    </div>
  );
}
