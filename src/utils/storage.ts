import { INITIAL_SRS_DECK } from '../data/laoPack';
import type { PersistedProgress } from '../types/laolearn';

const STORAGE_KEY = 'laolearn_progress_v2';

export function getDefaultProgress(): PersistedProgress {
  return {
    xp: 0,
    masteredChars: [],
    completedQuizzes: [],
    srsDeck: INITIAL_SRS_DECK.map((c) => ({ ...c })),
    dialogueReps: {},
    reviewsByDate: {},
    showRoman: true,
    darkMode: false,
    activeLessonId: 'l1',
  };
}

export function loadProgress(): PersistedProgress {
  const defaults = getDefaultProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const saved = { ...defaults, ...(JSON.parse(raw) as Partial<PersistedProgress>) };
    // Bổ sung thẻ mẫu mới thêm ở các phiên bản sau
    const savedIds = new Set(saved.srsDeck.map((c) => c.id));
    return {
      ...saved,
      srsDeck: [...saved.srsDeck, ...defaults.srsDeck.filter((c) => !savedIds.has(c.id))],
    };
  } catch {
    return defaults;
  }
}

export function saveProgress(progress: PersistedProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Bỏ qua khi trình duyệt chặn hoặc hết chỗ lưu
  }
}
