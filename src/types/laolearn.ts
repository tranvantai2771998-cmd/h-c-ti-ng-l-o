export type NavTab = 'learn' | 'vocab' | 'script' | 'srs' | 'roleplay' | 'progress';
export type ScriptSubTab = 'consonants' | 'compounds' | 'vowels' | 'tones';
export type ConsonantClass = 'high' | 'mid' | 'low';
export type CefrLevel = 'A0' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
export type VocabCategory =
  | 'greetings'
  | 'numbers'
  | 'food'
  | 'shopping'
  | 'family'
  | 'nature'
  | 'travel'
  | 'time'
  | 'health'
  | 'society'
  | 'business'
  | 'academic';

export interface VocabWord {
  id: string;
  lao: string;
  latin: string;
  phoneticVi: string;
  vi: string;
  category: VocabCategory;
  level: CefrLevel;
  exampleLao: string;
  exampleVi: string;
  visualKey: string;
  image?: string;
}

export interface ConsonantItem {
  id: string;
  char: string;
  name: string;
  meaning: string;
  cls: ConsonantClass;
  sound: string;
  vi: string;
  mnemonicTip: string;
  mnemonicImage?: string;
}

export interface VowelItem {
  id: string;
  char: string;
  latin: string;
  length: 'ngắn' | 'dài' | 'đôi';
  example: string;
  exampleMeaning: string;
  visualKey?: string;
  mnemonicTip?: string;
}

export interface ToneMarkItem {
  id: string;
  mark: string;
  sample: string;
  name: string;
  laoName: string;
  effect: string;
}

export interface WordSegment {
  text: string;
  latin: string;
  phoneticVi: string;
  meaning: string;
  visualKey?: string;
  mnemonicTip?: string;
}

export interface LessonSentence {
  lao: string;
  vi: string;
  sceneImage: string;
  sceneAlt: string;
  sceneHint: string;
  segments: WordSegment[];
}

export interface LessonQuizOption {
  text: string;
  correct: boolean;
}

export interface LessonItem {
  id: string;
  order: number;
  level: CefrLevel;
  titleVi: string;
  titleLao: string;
  image: string;
  imageAlt: string;
  culturalNote: string;
  sentences: LessonSentence[];
  quiz: {
    q: string;
    options: LessonQuizOption[];
  };
}

export interface SrsCard {
  id: string;
  kind: 'Từ vựng' | 'Chữ cái' | 'Mẫu câu';
  level?: CefrLevel;
  front: string;
  vi: string;
  phonetic: string;
  image?: string;
  imageAlt?: string;
  reps: number;
  interval: number;
  ef: number;
  /** Ngày đến hạn (YYYY-MM-DD, giờ địa phương). Trống = thẻ mới, đến hạn ngay. */
  dueDate?: string;
}

export interface RoleplaySuggestion {
  lao: string;
  phoneticVi: string;
  /** Tên hình trong public/emoji: người nói trước, rồi tới các vật minh họa. */
  scene: string[];
  vi: string;
  action: DialogueAction;
  replyAction: DialogueAction;
  replyLao: string;
  replyPhoneticVi: string;
  replyScene: string[];
  replyVi: string;
  /** Câu này kết thúc đoạn, bỏ qua các lượt còn lại. */
  ends?: boolean;
}

export type DialogueTopic =
  | 'greeting'
  | 'daily'
  | 'food'
  | 'shopping'
  | 'travel'
  | 'appointment'
  | 'work'
  | 'home'
  | 'health'
  | 'problem';

/** Nơi chốn dùng để vẽ cảnh hai người nói chuyện. */
export type DialogueSetting =
  | 'market'
  | 'restaurant'
  | 'shop'
  | 'office'
  | 'home'
  | 'street'
  | 'tuktuk'
  | 'hotel'
  | 'clinic'
  | 'river'
  | 'phone';

/** Tư thế của một nhân vật trong cảnh hội thoại. */
export type Pose =
  | 'stand'
  | 'wave'
  | 'nop'
  | 'sorry'
  | 'ask'
  | 'point'
  | 'away'
  | 'up'
  | 'self'
  | 'heart'
  | 'give'
  | 'take'
  | 'pay'
  | 'show'
  | 'phone'
  | 'phoneaway'
  | 'phonesorry'
  | 'phonesweat'
  | 'phonetooth'
  | 'think'
  | 'thumbs'
  | 'no'
  | 'wait'
  | 'eat'
  | 'achehead'
  | 'achethroat'
  | 'cough'
  | 'sleepy'
  | 'sweat'
  | 'fan'
  | 'belly'
  | 'write'
  | 'hold'
  | 'shake'
  | 'wear'
  | 'scan'
  | 'watch'
  | 'lean'
  | 'ride';

/** Tư thế, kèm vật cầm trên tay (tên hình trong public/emoji) nếu có. */
export type ActorPose = Pose | `${Pose}:${string}`;

/** Người nói làm gì, và người nghe làm gì nếu không chỉ đứng nghe. */
export type DialogueAction = ActorPose | `${ActorPose}>${ActorPose}`;

export type DialogueStep = 'listen' | 'shadow' | 'speak';

/** Số lần đã luyện xong cả đoạn, theo từng bước. */
export type DialogueReps = Record<DialogueStep, number>;

export interface DialogueTurn {
  speaker: 'bot' | 'user';
  lao: string;
  phoneticVi: string;
  vi: string;
  scene: string[];
  action: DialogueAction;
}

export interface RoleplayScenario {
  id: string;
  level: CefrLevel;
  topic: DialogueTopic;
  setting: DialogueSetting;
  title: string;
  sub: string;
  context: string;
  /** Ảnh bìa; đoạn không có ảnh thì dùng `cover`. */
  image?: string;
  imageAlt?: string;
  /** Hình đại diện trong public/emoji. */
  cover?: string;
  botLao: string;
  botPhoneticVi: string;
  botScene: string[];
  botVi: string;
  botAction: DialogueAction;
  suggestions: RoleplaySuggestion[];
  /** Các lượt trả lời tiếp theo, nếu đoạn hội thoại dài hơn một lượt. */
  nextTurns?: RoleplaySuggestion[];
}

export interface VoiceClip {
  url: string;
  /** Điểm giống giọng mẫu (0–100); trống khi không chấm được. */
  score?: number;
}

export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  lao: string;
  phoneticVi?: string;
  scene: string[];
  action: DialogueAction;
  /** Bản thu giọng người học cho lượt này. */
  clip?: VoiceClip;
  vi: string;
}

export interface DailyReviewPoint {
  day: string;
  count: number;
}

export interface PersistedProgress {
  dialogueReps: Record<string, DialogueReps>;
  xp: number;
  masteredChars: string[];
  completedQuizzes: string[];
  srsDeck: SrsCard[];
  /** Số lượt ôn theo ngày, khóa là YYYY-MM-DD. */
  reviewsByDate: Record<string, number>;
  showRoman: boolean;
  darkMode: boolean;
  activeLessonId: string;
}
