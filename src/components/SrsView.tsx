import { Gauge, RotateCcw, Volume2 } from 'lucide-react';
import { useState } from 'react';
import type { SrsCard } from '../types/laolearn';
import { speakLao } from '../utils/audio';
import { isDue, scheduleCard, type SrsRating } from '../utils/srs';
import { IllustratedMedia } from './IllustratedMedia';

interface SrsViewProps {
  deck: SrsCard[];
  today: string;
  onRateCard: (cardId: string, rating: SrsRating) => void;
}

export function SrsView({ deck, today, onRateCard }: SrsViewProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  // Hàng đợi "luyện thêm" sau khi hết thẻ đến hạn: không làm thay đổi lịch ôn
  const [extraIds, setExtraIds] = useState<string[]>([]);

  const dueCards = deck.filter((c) => isDue(c, today));
  const isExtra = dueCards.length === 0 && extraIds.length > 0;
  const currentCard = isExtra ? deck.find((c) => c.id === extraIds[0]) : dueCards[0];

  const handleRate = (rating: SrsRating) => {
    if (!currentCard) return;
    if (isExtra) {
      setExtraIds(([first, ...rest]) => (rating === 1 ? [...rest, first] : rest));
    } else {
      onRateCard(currentCard.id, rating);
    }
    setIsFlipped(false);
  };

  if (!currentCard) {
    return (
      <div className="flex flex-col items-center justify-center gap-5 py-12">
        <div className="w-full max-w-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-8 flex flex-col items-center text-center gap-4">
          <span className="font-lao text-[42px] text-success dark:text-emerald-400 leading-none">
            ເກັ່ງຫຼາຍ!
          </span>
          <h2 className="font-headline text-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            Bạn đã ôn hết thẻ hôm nay
          </h2>
          <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
            Tuyệt vời! Toàn bộ {deck.length} thẻ ghi nhớ SM-2 đã được cập nhật lịch ôn tập tiếp theo.
          </p>
          <button
            type="button"
            onClick={() => {
              setExtraIds(deck.map((c) => c.id));
              setIsFlipped(false);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[14px] font-semibold hover:opacity-90 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Luyện thêm một lượt (không đổi lịch ôn)</span>
          </button>
        </div>
      </div>
    );
  }

  const intervalLabel = (rating: SrsRating) =>
    isExtra ? 'Luyện thêm' : `${scheduleCard(currentCard, rating, today).interval} ngày`;

  return (
    <div className="flex flex-col gap-6 items-center">
      <div className="w-full max-w-xl flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-[22px] sm:text-[24px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            Ôn tập Lặp lại Ngắt quãng (SM-2)
          </h2>
          <span className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            {isExtra
              ? `Luyện thêm: còn ${extraIds.length} thẻ`
              : `Thẻ đến hạn hôm nay: ${dueCards.length} / ${deck.length} thẻ`}
          </span>
        </div>
        <span className="font-mono text-[13px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
          EF: {currentCard.ef.toFixed(2)} · Lặp: {currentCard.reps}
        </span>
      </div>

      {/* Flashcard */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => setIsFlipped((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsFlipped((prev) => !prev);
          }
        }}
        className="w-full max-w-xl min-h-72 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-8 flex flex-col items-center justify-center gap-4 text-center cursor-pointer hover:border-light-primary dark:hover:border-dark-primary"
      >
        <span className="font-label text-[12px] font-semibold text-light-primary dark:text-dark-primary">
          {currentCard.kind}
          {currentCard.level ? ` · ${currentCard.level}` : ''}
        </span>

        <p className="font-lao text-[42px] sm:text-[48px] leading-[1.4] font-semibold text-light-on-surface dark:text-dark-on-surface">
          {currentCard.front}
        </p>

        {isFlipped && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant w-full">
            {currentCard.image && (
              <IllustratedMedia
                src={currentCard.image}
                alt={currentCard.imageAlt ?? currentCard.vi}
                fallbackTitle={currentCard.vi}
                className="w-28 aspect-[4/3] shrink-0 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant"
              />
            )}
            <div className="flex flex-col items-center sm:items-start gap-1 text-center sm:text-left">
              <p className="font-headline text-[20px] font-semibold text-light-primary dark:text-dark-primary">
                {currentCard.vi}
              </p>
              <p className="font-mono text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {currentCard.phonetic}
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              speakLao(currentCard.front, 0.75);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-label text-[12px] font-semibold hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high cursor-pointer"
          >
            <Gauge className="w-3.5 h-3.5" aria-hidden="true" />
            <span>0.75x</span>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              speakLao(currentCard.front, 1.0);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-label text-[12px] font-semibold hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>1.0x</span>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsFlipped((prev) => !prev);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[12px] font-semibold hover:opacity-90 cursor-pointer"
          >
            <span>{isFlipped ? 'Ẩn đáp án' : 'Lật thẻ xem nghĩa'}</span>
          </button>
        </div>
      </div>

      {/* SM-2 Rating Buttons */}
      <div className="w-full max-w-xl grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <button
          type="button"
          onClick={() => handleRate(1)}
          className="p-3 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container flex flex-col items-center cursor-pointer hover:opacity-90"
        >
          <span className="font-label text-[14px] font-semibold">Quên</span>
          <span className="font-mono text-[12px] tabular-nums">Gặp lại ngay</span>
        </button>

        <button
          type="button"
          onClick={() => handleRate(2)}
          className="p-3 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container flex flex-col items-center cursor-pointer hover:opacity-90"
        >
          <span className="font-label text-[14px] font-semibold">Khó</span>
          <span className="font-mono text-[12px] tabular-nums">{intervalLabel(2)}</span>
        </button>

        <button
          type="button"
          onClick={() => handleRate(3)}
          className="p-3 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex flex-col items-center cursor-pointer hover:opacity-90"
        >
          <span className="font-label text-[14px] font-semibold">Tốt</span>
          <span className="font-mono text-[12px] tabular-nums">{intervalLabel(3)}</span>
        </button>

        <button
          type="button"
          onClick={() => handleRate(4)}
          className="p-3 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-success text-on-success flex flex-col items-center cursor-pointer hover:opacity-90"
        >
          <span className="font-label text-[14px] font-semibold">Dễ</span>
          <span className="font-mono text-[12px] tabular-nums">{intervalLabel(4)}</span>
        </button>
      </div>
    </div>
  );
}
