import type { SrsCard } from '../types/laolearn';
import { addDays, toDateKey } from './dates';

/** 1 = Quên, 2 = Khó, 3 = Tốt, 4 = Dễ */
export type SrsRating = 1 | 2 | 3 | 4;

const QUALITY: Record<SrsRating, number> = { 1: 1, 2: 3, 3: 4, 4: 5 };

export function isDue(card: SrsCard, today: string): boolean {
  return !card.dueDate || card.dueDate <= today;
}

function nextInterval(card: SrsCard, rating: SrsRating): number {
  if (rating === 1) return 0;
  if (card.reps === 0) return rating === 4 ? 3 : 1;
  if (rating === 2) return Math.max(1, Math.round(card.interval * 1.2));
  const good = card.reps === 1 ? 6 : Math.round(card.interval * card.ef);
  return rating === 4 ? Math.round(good * 1.3) : good;
}

/** Tính lịch ôn kế tiếp theo SM-2 (có thêm mức Khó/Dễ). */
export function scheduleCard(card: SrsCard, rating: SrsRating, today = toDateKey()): SrsCard {
  const miss = 5 - QUALITY[rating];
  const interval = nextInterval(card, rating);
  const ef = Math.max(1.3, card.ef + (0.1 - miss * (0.08 + miss * 0.02)));
  return {
    ...card,
    reps: rating === 1 ? 0 : card.reps + 1,
    interval,
    ef: Number(ef.toFixed(2)),
    dueDate: addDays(today, interval),
  };
}
