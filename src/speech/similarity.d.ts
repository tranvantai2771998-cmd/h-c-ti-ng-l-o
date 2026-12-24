export interface SpeechFeatures {
  T: number;
}

export interface Comparison {
  /** Khoảng cách âm, càng nhỏ càng giống. */
  d: number;
  /** Độ lệch ngữ điệu theo nửa cung; null khi câu quá ngắn để đo. */
  rm: number | null;
  off: number;
  u: Array<number | null>;
  v: Array<number | null>;
  ratio: number;
}

export function loadWeights(buffer: ArrayBuffer): void;
/** Trả về null khi không nghe thấy tiếng nói. */
export function analyse(pcm: Float32Array): SpeechFeatures | null;
export function compare(sample: SpeechFeatures, learner: SpeechFeatures): Comparison;
