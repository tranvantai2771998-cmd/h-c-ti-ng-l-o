import type { DialogueSetting, DialogueTurn } from '../types/laolearn';
import { emojiUrl } from '../utils/emoji';
import { DialogueBackdrop } from './DialogueBackdrop';

const LEARNER = 'person-raising-hand';
// Các hình chỉ có khuôn mặt, cần vẽ thêm thân
const HEAD_ONLY = new Set(['man', 'woman', 'old-man', 'old-woman']);
const PROP_SIZE = 56;

interface DialogueStageProps {
  setting: DialogueSetting;
  /** Hình người đối thoại trong public/emoji. */
  partner: string;
  turn: DialogueTurn;
  className?: string;
}

function Person({ name, x, active }: { name: string; x: number; active: boolean }) {
  return (
    <g
      style={{
        transform: active ? 'scale(1.1)' : 'none',
        transformOrigin: `${x}px 250px`,
        transition: 'transform 250ms',
      }}
    >
      {HEAD_ONLY.has(name) ? (
        <>
          <path fill="#3f7fbf" d={`M${x - 46} 262q0-52 46-52t46 52z`} />
          <image href={emojiUrl(name)} x={x - 42} y="134" width="84" height="84" />
        </>
      ) : (
        <image href={emojiUrl(name)} x={x - 62} y="134" width="124" height="124" />
      )}
    </g>
  );
}

/** Cảnh hai người nói chuyện; bong bóng trên đầu người đang nói chứa hình minh họa câu nói. */
export function DialogueStage({ setting, partner, turn, className = '' }: DialogueStageProps) {
  const props = turn.scene.slice(1);
  const isBot = turn.speaker === 'bot';
  const width = props.length * (PROP_SIZE + 10) + 14;
  const left = isBot ? 48 : 432 - width;
  const tail = isBot ? 100 : 380;

  return (
    <svg
      viewBox="0 0 480 260"
      role="img"
      aria-label={`${isBot ? 'Người Lào' : 'Bạn'} nói: ${turn.vi}`}
      className={`block w-full ${className}`}
    >
      <DialogueBackdrop setting={setting} />
      {setting === 'phone' && (
        <image href={emojiUrl('telephone-receiver')} x="220" y="130" width="40" height="40" />
      )}
      <Person name={partner} x={92} active={isBot} />
      <Person name={LEARNER} x={388} active={!isBot} />
      <g>
        <path
          fill="#fff"
          stroke="#1f2a44"
          strokeWidth="3"
          strokeLinejoin="round"
          d={`M${tail - 11} 84 ${tail} 108 ${tail + 11} 84z`}
        />
        <rect
          x={left}
          y="12"
          width={width}
          height={PROP_SIZE + 18}
          rx="18"
          fill="#fff"
          stroke="#1f2a44"
          strokeWidth="3"
        />
        <path fill="#fff" d={`M${tail - 9} 80h18v6h-18z`} />
        {props.map((name, i) => (
          <image
            key={name}
            href={emojiUrl(name)}
            x={left + 12 + i * (PROP_SIZE + 10)}
            y="21"
            width={PROP_SIZE}
            height={PROP_SIZE}
          />
        ))}
      </g>
    </svg>
  );
}
