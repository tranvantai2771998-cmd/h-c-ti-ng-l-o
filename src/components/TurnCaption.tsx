import type { DialogueTurn } from '../types/laolearn';

interface TurnCaptionProps {
  turn: DialogueTurn;
  showRoman: boolean;
}

/** Câu đang nói, cỡ lớn: chữ Lào, phiên âm, nghĩa. */
export function TurnCaption({ turn, showRoman }: TurnCaptionProps) {
  return (
    <div className="flex flex-col gap-1 text-center min-h-32">
      <span className="font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary">
        {turn.speaker === 'bot' ? 'Người Lào' : 'Bạn'}
      </span>
      <p className="font-lao text-[28px] leading-snug text-light-on-surface dark:text-dark-on-surface">
        {turn.lao}
      </p>
      {showRoman && (
        <p className="font-body text-[18px] font-medium italic text-light-primary dark:text-dark-primary">
          {turn.phoneticVi}
        </p>
      )}
      <p className="font-body text-[15px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
        {turn.vi}
      </p>
    </div>
  );
}
