import { Eye, EyeOff, Flame, Menu, Moon, Sun, Zap } from 'lucide-react';
import { VOCAB_BANK } from '../data/vocabBank';
import type { NavTab } from '../types/laolearn';

interface HeaderProps {
  activeTab: NavTab;
  streak: number;
  xp: number;
  showRoman: boolean;
  darkMode: boolean;
  onToggleRoman: () => void;
  onToggleTheme: () => void;
  onOpenMobileMenu: () => void;
}

const PAGE_TITLES: Record<NavTab, string> = {
  learn: 'Lộ trình Học Tiếng Lào (A0–C1)',
  vocab: `Kho Từ vựng Tiếng Lào A0–C1 (${VOCAB_BANK.length} từ)`,
  script: 'Bảng chữ cái & Tập viết Tiếng Lào',
  srs: 'Ôn tập Lặp lại Ngắt quãng (SRS)',
  roleplay: 'Luyện Hội thoại Tình huống (A0–C1)',
  progress: 'Tiến độ & Thành tích Học tập',
};

export function Header({
  activeTab,
  streak,
  xp,
  showRoman,
  darkMode,
  onToggleRoman,
  onToggleTheme,
  onOpenMobileMenu,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 min-h-16 px-4 lg:px-6 py-2.5 border-b border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 backdrop-blur-sm flex items-center justify-between gap-4">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Mở menu điều hướng"
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface shrink-0"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-baseline gap-3 min-w-0">
          <h1 className="font-headline text-[18px] sm:text-[20px] font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
            {PAGE_TITLES[activeTab]}
          </h1>
          <span className="hidden xl:inline text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant whitespace-nowrap shrink-0">
            Cỡ chữ Lào: +25% chuẩn dễ đọc
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {/* Streak & XP */}
        <div
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-[12px] font-semibold tabular-nums whitespace-nowrap shrink-0"
          title="Chuỗi ngày học liên tiếp"
        >
          <Flame className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{streak} ngày</span>
        </div>

        <div
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-[12px] font-semibold tabular-nums whitespace-nowrap shrink-0"
          title="Tổng điểm kinh nghiệm"
        >
          <Zap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{xp} XP</span>
        </div>

        {/* Transliteration Toggle */}
        <button
          type="button"
          onClick={onToggleRoman}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-label text-[12px] font-medium hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high whitespace-nowrap shrink-0 cursor-pointer"
        >
          {showRoman ? (
            <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          ) : (
            <EyeOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          )}
          <span className="hidden md:inline">
            Phiên âm: {showRoman ? 'Bật' : 'Tắt'}
          </span>
        </button>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={darkMode ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối'}
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high shrink-0 cursor-pointer"
        >
          {darkMode ? (
            <Sun className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Moon className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </header>
  );
}
