import type { RoleplaySuggestion } from '../types/laolearn';

const MIN_SIMILARITY = 0.6;
const MIN_PARTIAL_LENGTH = 4;

function normalize(text: string): string {
  return text
    .normalize('NFC')
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]/gu, '');
}

function bigrams(text: string): string[] {
  return Array.from({ length: Math.max(0, text.length - 1) }, (_, i) => text.slice(i, i + 2));
}

/** Hệ số Dice trên cặp ký tự liền nhau: 1 = giống hệt, 0 = khác hẳn. */
function similarity(a: string, b: string): number {
  if (a === b) return 1;
  const left = bigrams(a);
  const right = bigrams(b);
  if (left.length === 0 || right.length === 0) return 0;
  const total = left.length + right.length;
  let shared = 0;
  for (const pair of left) {
    const at = right.indexOf(pair);
    if (at >= 0) {
      shared += 1;
      right.splice(at, 1);
    }
  }
  return (2 * shared) / total;
}

/** Tìm câu gợi ý giống câu người học gõ nhất, hoặc undefined nếu không đủ giống. */
export function findMatchingSuggestion(
  input: string,
  suggestions: RoleplaySuggestion[],
): RoleplaySuggestion | undefined {
  const typed = normalize(input);
  let best: RoleplaySuggestion | undefined;
  let bestScore = 0;
  for (const suggestion of suggestions) {
    const target = normalize(suggestion.lao);
    const isPart = typed.length >= MIN_PARTIAL_LENGTH && target.includes(typed);
    const score = Math.max(similarity(typed, target), isPart ? MIN_SIMILARITY : 0);
    if (score > bestScore) {
      best = suggestion;
      bestScore = score;
    }
  }
  return bestScore >= MIN_SIMILARITY ? best : undefined;
}
