import type { DailyReviewPoint } from '../types/laolearn';

const DAY_LABELS = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

/** Ngày theo giờ địa phương, dạng YYYY-MM-DD (so sánh chuỗi được). */
export function toDateKey(date = new Date()): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

function parseDateKey(key: string): Date {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function addDays(key: string, days: number): string {
  const date = parseDateKey(key);
  date.setDate(date.getDate() + days);
  return toDateKey(date);
}

/** Số ngày học liên tiếp; hôm nay chưa học thì chuỗi tới hôm qua vẫn được giữ. */
export function getStreak(reviewsByDate: Record<string, number>, today: string): number {
  let cursor = reviewsByDate[today] ? today : addDays(today, -1);
  let streak = 0;
  while (reviewsByDate[cursor]) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

export function getLast7Days(
  reviewsByDate: Record<string, number>,
  today: string,
): DailyReviewPoint[] {
  return Array.from({ length: 7 }, (_, idx) => {
    const key = addDays(today, idx - 6);
    return { day: DAY_LABELS[parseDateKey(key).getDay()], count: reviewsByDate[key] ?? 0 };
  });
}
