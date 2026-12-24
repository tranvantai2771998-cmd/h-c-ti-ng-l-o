import type { Comparison } from './similarity';

export const PASS_SCORE = 80;

export interface SpeechScore {
  total: number;
  sound: number;
  /** null khi câu quá ngắn để đo ngữ điệu. */
  tone: number | null;
  /** Đường cao độ của giọng mẫu và của người học, đã căn theo thời gian. */
  sampleCurve: Array<number | null>;
  learnerCurve: Array<number | null>;
}

type Point = readonly [distance: number, score: number];

// Mốc âm đo trên câu dài: cùng câu khác giọng 0,23–0,52; khác câu từ 0,56, giữa 0,64.
const SOUND_POINTS: Point[] = [[0.2, 100], [0.57, 80], [0.64, 50], [0.72, 25], [0.9, 0]];
const TONE_POINTS: Point[] = [[0.3, 100], [1.2, 80], [2.5, 45], [5, 0]];
/** Ngữ điệu giống không cứu được câu sai âm. */
const MAX_TONE_BONUS = 10;

function interpolate(x: number, points: Point[]): number {
  if (x <= points[0][0]) return points[0][1];
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1];
    const [x1, y1] = points[i];
    if (x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  }
  return points[points.length - 1][1];
}

export function toScore(c: Comparison): SpeechScore {
  const lengthMismatch = c.ratio > 2.2 || c.ratio < 0.4;
  const sound = interpolate(c.d, SOUND_POINTS) * (lengthMismatch ? 0.7 : 1);
  const tone = c.rm === null ? null : interpolate(c.rm, TONE_POINTS);
  const mixed = tone === null ? sound : 0.6 * sound + 0.4 * tone;
  return {
    total: Math.round(Math.min(mixed, sound + MAX_TONE_BONUS)),
    sound: Math.round(sound),
    tone: tone === null ? null : Math.round(tone),
    sampleCurve: c.u,
    learnerCurve: c.v.map((v) => (v === null ? null : v + c.off)),
  };
}
