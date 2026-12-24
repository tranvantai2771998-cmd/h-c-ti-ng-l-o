import {
  INITIAL_DAILY_REVIEWS,
  INITIAL_MASTERED_CHARS,
  INITIAL_SRS_DECK,
} from '../data/laoPack';
import type { PersistedProgress } from '../types/laolearn';

const STORAGE_KEY = 'laolearn_progress_v1';

export function getDefaultProgress(): PersistedProgress {
  return {
    xp: 340,
    streak: 5,
    masteredChars: [...INITIAL_MASTERED_CHARS],
    completedQuizzes: [],
    srsDeck: INITIAL_SRS_DECK.map((c) => ({ ...c })),
    dailyReviews: INITIAL_DAILY_REVIEWS.map((d) => ({ ...d })),
    wordsLearned: 24,
    showRoman: true,
    darkMode: false,
    activeLessonId: 'l1',
  };
}

export function loadProgress(): PersistedProgress {
  if (typeof window === 'undefined') return getDefaultProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<PersistedProgress>;
    const defaults = getDefaultProgress();
    return {
      xp: typeof parsed.xp === 'number' ? parsed.xp : defaults.xp,
      streak: typeof parsed.streak === 'number' ? parsed.streak : defaults.streak,
      masteredChars: Array.isArray(parsed.masteredChars) ? parsed.masteredChars : defaults.masteredChars,
      completedQuizzes: Array.isArray(parsed.completedQuizzes)
        ? parsed.completedQuizzes
        : defaults.completedQuizzes,
      srsDeck:
        Array.isArray(parsed.srsDeck) && parsed.srsDeck.length > 0
          ? [
              ...parsed.srsDeck.map((card) => {
                const fallback = INITIAL_SRS_DECK.find((d) => d.id === card.id);
                return {
                  ...card,
                  image: card.image ?? fallback?.image,
                  imageAlt: card.imageAlt ?? fallback?.imageAlt,
                };
              }),
              ...INITIAL_SRS_DECK.filter(
                (seed) => !parsed.srsDeck!.some((saved) => saved.id === seed.id),
              ).map((c) => ({ ...c })),
            ]
          : defaults.srsDeck,
      dailyReviews:
        Array.isArray(parsed.dailyReviews) && parsed.dailyReviews.length === 7
          ? parsed.dailyReviews
          : defaults.dailyReviews,
      wordsLearned: typeof parsed.wordsLearned === 'number' ? parsed.wordsLearned : defaults.wordsLearned,
      showRoman: typeof parsed.showRoman === 'boolean' ? parsed.showRoman : defaults.showRoman,
      darkMode: typeof parsed.darkMode === 'boolean' ? parsed.darkMode : defaults.darkMode,
      activeLessonId:
        typeof parsed.activeLessonId === 'string' ? parsed.activeLessonId : defaults.activeLessonId,
    };
  } catch {
    return getDefaultProgress();
  }
}

export function saveProgress(progress: PersistedProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}
