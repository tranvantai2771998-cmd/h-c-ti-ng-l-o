import { RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { CONSONANTS, CULTURAL_MEDIA } from '../data/laoPack';
import type { DailyReviewPoint } from '../types/laolearn';
import { IllustratedMedia } from './IllustratedMedia';

interface ProgressViewProps {
  streak: number;
  xp: number;
  masteredCharsCount: number;
  wordsLearned: number;
  dailyReviews: DailyReviewPoint[];
  onResetAllProgress: () => void;
}

export function ProgressView({
  streak,
  xp,
  masteredCharsCount,
  wordsLearned,
  dailyReviews,
  onResetAllProgress,
}: ProgressViewProps) {
  const [confirmingReset, setConfirmingReset] = useState(false);

  const maxValue = Math.max(20, ...dailyReviews.map((d) => d.count));
  const goalPct = Math.round((15 / maxValue) * 100);

  return (
    <div className="flex flex-col gap-6">
      {/* Cultural Milestone Banner */}
      <div className="relative overflow-hidden rounded-xl border border-light-outline-variant dark:border-dark-outline-variant h-40 sm:h-44">
        <IllustratedMedia
          src={CULTURAL_MEDIA.patuxai}
          alt="Minh họa Khải Hoàn Môn Patuxai tại Viêng Chăn dưới nắng sớm"
          fallbackTitle="Hành trình chinh phục Tiếng Lào"
          eager
          className="w-full h-full"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0c1226]/85 via-[#0c1226]/50 to-transparent"
        />
        <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-end sm:justify-center max-w-xl gap-1">
          <span className="font-label text-[12px] font-semibold text-[#ffdbca]">
            Hành trình Viêng Chăn · Cấp độ A0–A1
          </span>
          <h2 className="font-headline text-[22px] sm:text-[24px] font-semibold text-white">
            Duy trì nhịp học mỗi ngày
          </h2>
          <p className="font-body text-[13px] text-white/85 tabular-nums">
            Bạn đang giữ chuỗi {streak} ngày liên tiếp với {xp} XP tích lũy.
          </p>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-4 flex flex-col gap-1">
          <span className="font-label text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Chuỗi ngày học
          </span>
          <span className="font-headline text-[30px] sm:text-[34px] font-bold leading-tight text-light-secondary dark:text-dark-secondary tabular-nums">
            {streak} ngày
          </span>
        </article>

        <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-4 flex flex-col gap-1">
          <span className="font-label text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Tổng điểm kinh nghiệm
          </span>
          <span className="font-headline text-[30px] sm:text-[34px] font-bold leading-tight text-light-primary dark:text-dark-primary tabular-nums">
            {xp} XP
          </span>
        </article>

        <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-4 flex flex-col gap-1">
          <span className="font-label text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Chữ cái đã thuộc
          </span>
          <span className="font-headline text-[30px] sm:text-[34px] font-bold leading-tight text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {masteredCharsCount} / {CONSONANTS.length}
          </span>
        </article>

        <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-4 flex flex-col gap-1">
          <span className="font-label text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Từ vựng đã nhớ
          </span>
          <span className="font-headline text-[30px] sm:text-[34px] font-bold leading-tight text-success dark:text-emerald-400 tabular-nums">
            {wordsLearned} từ
          </span>
        </article>
      </div>

      {/* 7-Day Learning Chart */}
      <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-5 sm:p-6 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-headline text-[20px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            Biểu đồ Từ &amp; Chữ đã ôn trong 7 ngày
          </h2>
          <span className="font-label text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            Mục tiêu: 15 mục / ngày
          </span>
        </div>

        <div className="relative pt-6">
          {/* Dashed daily goal marker */}
          <div
            className="pointer-events-none absolute left-0 right-0 border-t border-dashed border-light-outline/60 dark:border-dark-outline/60"
            style={{ bottom: `calc(28px + ${goalPct}% * 0.78)` }}
            aria-hidden="true"
          />

          <div className="grid grid-cols-7 gap-3 sm:gap-4 items-end h-52 pb-2 border-b border-light-outline-variant dark:border-dark-outline-variant">
            {dailyReviews.map((item) => {
              const heightPct = Math.max(6, Math.min(100, Math.round((item.count / maxValue) * 100)));
              const metGoal = item.count >= 15;
              return (
                <div key={item.day} className="flex flex-col items-center gap-1.5 h-full justify-end">
                  <span className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {item.count}
                  </span>
                  <div
                    className={`w-full max-w-12 rounded-t-md transition-all duration-300 ${
                      metGoal
                        ? 'bg-light-primary dark:bg-dark-primary'
                        : 'bg-light-primary/55 dark:bg-dark-primary/50'
                    }`}
                    style={{ height: `${heightPct}%` }}
                  />
                  <span className="font-label text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {item.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </article>

      {/* Progress Reset (Inline Confirmation) */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <span className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Dữ liệu học tập được lưu tự động trên trình duyệt của bạn.
        </span>

        {!confirmingReset ? (
          <button
            type="button"
            onClick={() => setConfirmingReset(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error dark:hover:text-dark-error hover:border-light-error dark:hover:border-dark-error font-label text-[12px] font-medium cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Xóa tiến độ, học lại từ đầu</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onResetAllProgress();
                setConfirmingReset(false);
              }}
              className="px-3 py-1.5 rounded-lg bg-light-error dark:bg-dark-error text-light-on-error dark:text-dark-on-error font-label text-[12px] font-semibold cursor-pointer"
            >
              Xác nhận xóa
            </button>
            <button
              type="button"
              onClick={() => setConfirmingReset(false)}
              className="px-3 py-1.5 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-[12px] font-medium cursor-pointer"
            >
              Hủy
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
