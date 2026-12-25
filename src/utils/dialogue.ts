import type {
  DialogueReps,
  DialogueTurn,
  RoleplayScenario,
  RoleplaySuggestion,
} from '../types/laolearn';
import { speakLao } from './audio';

/** Số lần nên luyện mỗi bước để nhớ được đoạn hội thoại. */
export const TARGET_REPS = 3;

export const NO_REPS: DialogueReps = { listen: 0, shadow: 0, speak: 0 };

function toTurns(sg: RoleplaySuggestion): DialogueTurn[] {
  return [
    {
      speaker: 'user',
      lao: sg.lao,
      phoneticVi: sg.phoneticVi,
      vi: sg.vi,
      scene: sg.scene,
      action: sg.action,
    },
    {
      speaker: 'bot',
      lao: sg.replyLao,
      phoneticVi: sg.replyPhoneticVi,
      vi: sg.replyVi,
      scene: sg.replyScene,
      action: sg.replyAction,
    },
  ];
}

/** Trải đoạn hội thoại thành các câu nối tiếp giữa hai người, theo câu trả lời gợi ý đầu tiên. */
export function dialogueTurns(scenario: RoleplayScenario): DialogueTurn[] {
  return [
    {
      speaker: 'bot',
      lao: scenario.botLao,
      phoneticVi: scenario.botPhoneticVi,
      vi: scenario.botVi,
      scene: scenario.botScene,
      action: scenario.botAction,
    },
    ...[...scenario.suggestions.slice(0, 1), ...(scenario.nextTurns ?? [])].flatMap(toTurns),
  ];
}

/** Đọc một câu bằng giọng của người nói, để hai người nghe khác nhau. */
export function speakTurn(
  turn: Pick<DialogueTurn, 'speaker' | 'lao' | 'scene'>,
  rate = 1.0,
): Promise<boolean> {
  if (turn.speaker === 'user') return speakLao(turn.lao, rate, { gender: 'male', pitch: 1.1 });
  const isMan = /^(old-)?man\b/.test(turn.scene[0]);
  return speakLao(turn.lao, rate, isMan ? { gender: 'male', pitch: 0.8 } : { gender: 'female' });
}
