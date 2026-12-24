import { useEffect, useMemo, useState } from 'react';
import { Header } from './components/Header';
import { LearnView } from './components/LearnView';
import { ProgressView } from './components/ProgressView';
import { RoleplayView } from './components/RoleplayView';
import { ScriptView } from './components/ScriptView';
import { Sidebar } from './components/Sidebar';
import { SrsView } from './components/SrsView';
import { VocabView } from './components/VocabView';
import { CONSONANTS } from './data/laoPack';
import { VOCAB_BANK } from './data/vocabBank';
import type { NavTab, PersistedProgress, SrsCard, VocabWord } from './types/laolearn';
import { getDefaultProgress, loadProgress, saveProgress } from './utils/storage';

function bumpTodayReview(dailyReviews: PersistedProgress['dailyReviews']) {
  return dailyReviews.map((item, idx) =>
    idx === dailyReviews.length - 1 ? { ...item, count: item.count + 1 } : item,
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('learn');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [progress, setProgress] = useState<PersistedProgress>(() => loadProgress());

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

  const srsDueCount = progress.srsDeck.filter((c) => !c.reviewedToday).length;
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
        wordsLearned: prev.wordsLearned + 2,
        completedQuizzes: [...prev.completedQuizzes, lessonId],
        dailyReviews: bumpTodayReview(prev.dailyReviews),
      };
    });
  };

  const handleToggleMasteredChar = (charId: string) => {
    setProgress((prev) => {
      const exists = prev.masteredChars.includes(charId);
      if (exists) {
        return {
          ...prev,
          masteredChars: prev.masteredChars.filter((id) => id !== charId),
        };
      }
      return {
        ...prev,
        xp: prev.xp + 10,
        masteredChars: [...prev.masteredChars, charId],
        dailyReviews: bumpTodayReview(prev.dailyReviews),
      };
    });
  };

  const handleRateSrsCard = (cardId: string, rating: 1 | 2 | 3 | 4) => {
    setProgress((prev) => {
      const quality = rating === 1 ? 1 : rating === 2 ? 3 : rating === 3 ? 4 : 5;
      const updatedDeck = prev.srsDeck.map((card) => {
        if (card.id !== cardId) return card;

        let nextReps = card.reps;
        let nextInterval = card.interval;

        if (rating < 2) {
          nextReps = 0;
          nextInterval = 1;
        } else {
          nextReps += 1;
          if (nextReps === 1) nextInterval = 1;
          else if (nextReps === 2) nextInterval = 6;
          else nextInterval = Math.round(card.interval * card.ef);
        }

        const nextEf = Math.max(
          1.3,
          card.ef + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)),
        );

        return {
          ...card,
          reps: nextReps,
          interval: nextInterval,
          ef: Number(nextEf.toFixed(2)),
          reviewedToday: true,
        };
      });

      return {
        ...prev,
        xp: prev.xp + 5,
        wordsLearned: rating >= 3 ? prev.wordsLearned + 1 : prev.wordsLearned,
        srsDeck: updatedDeck,
        dailyReviews: bumpTodayReview(prev.dailyReviews),
      };
    });
  };

  const handleResetSrsQueue = () => {
    setProgress((prev) => ({
      ...prev,
      srsDeck: prev.srsDeck.map((c) => ({ ...c, reviewedToday: false })),
    }));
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
        interval: 1,
        ef: 2.5,
        reviewedToday: false,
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
          interval: 1,
          ef: 2.5,
          reviewedToday: false,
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
      dailyReviews: bumpTodayReview(prev.dailyReviews),
    }));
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
          streak={progress.streak}
          xp={progress.xp}
          showRoman={progress.showRoman}
          darkMode={progress.darkMode}
          onToggleRoman={handleToggleRoman}
          onToggleTheme={handleToggleTheme}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6 max-w-5xl w-full mx-auto flex flex-col gap-6">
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
              onRateCard={handleRateSrsCard}
              onResetQueue={handleResetSrsQueue}
            />
          )}

          {activeTab === 'roleplay' && (
            <RoleplayView onPracticeTurn={handlePracticeRoleplayTurn} />
          )}

          {activeTab === 'progress' && (
            <ProgressView
              streak={progress.streak}
              xp={progress.xp}
              masteredCharsCount={masteredConsonantsCount}
              wordsLearned={progress.wordsLearned}
              dailyReviews={progress.dailyReviews}
              onResetAllProgress={handleResetAllProgress}
            />
          )}
        </main>
      </div>
    </div>
  );
}
