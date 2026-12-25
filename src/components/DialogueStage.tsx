import type { ActorPose, DialogueSetting, DialogueTurn } from '../types/laolearn';
import { emojiUrl } from '../utils/emoji';
import { ActionFigure, LEARNER_LOOK, PARTNER_LOOKS } from './ActionFigure';
import { DialogueBackdrop } from './DialogueBackdrop';

const PARTNER_X = 165;
const LEARNER_X = 315;
const PROP_SIZE = 42;

interface DialogueStageProps {
  setting: DialogueSetting;
  /** Hình người đối thoại trong public/emoji. */
  partner: string;
  turn: Pick<DialogueTurn, 'speaker' | 'vi' | 'scene' | 'action'>;
  className?: string;
}

/** Cảnh hai người nói chuyện và làm hành động của câu nói; bong bóng tóm tắt ý bằng hình. */
export function DialogueStage({ setting, partner, turn, className = '' }: DialogueStageProps) {
  const props = turn.scene.slice(1);
  const isBot = turn.speaker === 'bot';
  const [speakerPose, listenerPose = 'stand'] = turn.action.split('>') as ActorPose[];
  const width = props.length * (PROP_SIZE + 8) + 14;
  const left = isBot ? 14 : 466 - width;
  const tail = isBot ? Math.min(100, left + width - 24) : Math.max(380, left + 24);
  const tip = isBot ? 128 : 352;

  return (
    <svg
      viewBox="0 0 480 300"
      role="img"
      aria-label={`${isBot ? 'Người Lào' : 'Bạn'} nói: ${turn.vi}`}
      className={`block w-full ${className}`}
    >
      <g transform="translate(-38 0) scale(1.16)">
        <DialogueBackdrop setting={setting} />
      </g>
      <ActionFigure
        look={PARTNER_LOOKS[partner] ?? PARTNER_LOOKS.man}
        x={PARTNER_X}
        dir={1}
        actor={isBot ? speakerPose : listenerPose}
        speaking={isBot}
      />
      <ActionFigure
        look={LEARNER_LOOK}
        x={LEARNER_X}
        dir={-1}
        actor={isBot ? listenerPose : speakerPose}
        speaking={!isBot}
      />
      <g stroke="#1f2a44" strokeWidth="3" strokeLinejoin="round" fill="#fff">
        <path d={`M${tail - 9} 60 ${tip} 84 ${tail + 9} 60z`} />
        <rect x={left} y="8" width={width} height={PROP_SIZE + 14} rx="16" />
        <path stroke="none" d={`M${tail - 7} 56h14v6h-14z`} />
      </g>
      {props.map((name, i) => (
        <image
          key={name}
          href={emojiUrl(name)}
          x={left + 11 + i * (PROP_SIZE + 8)}
          y="15"
          width={PROP_SIZE}
          height={PROP_SIZE}
        />
      ))}
    </svg>
  );
}
