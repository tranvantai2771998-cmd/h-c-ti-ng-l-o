import { BarChart3, BookOpen, Languages, Layers, MessageSquare, Route, X } from 'lucide-react';
import type { NavTab } from '../types/laolearn';

interface SidebarProps {
  activeTab: NavTab;
  srsDueCount: number;
  vocabCount: number;
  isOpenMobile: boolean;
  onSelectTab: (tab: NavTab) => void;
  onCloseMobile: () => void;
}

const NAV_ITEMS: Array<{
  id: NavTab;
  label: string;
  icon: typeof Route;
}> = [
  { id: 'learn', label: 'Học tập', icon: Route },
  { id: 'vocab', label: 'Kho từ vựng', icon: BookOpen },
  { id: 'script', label: 'Bảng chữ cái Lào', icon: Languages },
  { id: 'srs', label: 'Ôn tập (SRS)', icon: Layers },
  { id: 'roleplay', label: 'Hội thoại', icon: MessageSquare },
  { id: 'progress', label: 'Tiến độ', icon: BarChart3 },
];

export function Sidebar({
  activeTab,
  srsDueCount,
  vocabCount,
  isOpenMobile,
  onSelectTab,
  onCloseMobile,
}: SidebarProps) {
  const handleSelect = (tab: NavTab) => {
    onSelectTab(tab);
    onCloseMobile();
  };

  return (
    <>
      {isOpenMobile && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-60 shrink-0 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-r border-light-outline-variant dark:border-dark-outline-variant flex flex-col justify-between p-4 transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-6">
          {/* Brand */}
          <div className="flex items-center justify-between gap-2 px-2 pt-1">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center font-lao text-[22px] font-bold leading-none shrink-0">
                ລ
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-headline text-[16px] font-semibold leading-tight text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                  LaoLearn
                </span>
                <span className="font-lao text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant whitespace-nowrap">
                  ພາສາລາວ • Việt
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Đóng thanh điều hướng"
              className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Primary Navigation */}
          <nav aria-label="Điều hướng chính" className="flex flex-col gap-1">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelect(id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between gap-2 px-4 py-2.5 rounded-lg font-label text-[14px] font-semibold text-left whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                    <span className="truncate">{label}</span>
                  </span>
                  {id === 'vocab' && (
                    <span className="font-label text-[12px] font-medium tabular-nums opacity-75 shrink-0">
                      {vocabCount}
                    </span>
                  )}
                  {id === 'srs' && (
                    <span className="px-2 py-0.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[12px] font-medium tabular-nums shrink-0">
                      {srsDueCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Language Pack Card */}
        <div className="p-3 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-1">
          <span className="font-label text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Gói ngôn ngữ
          </span>
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
              Tiếng Lào (lo-LA)
            </span>
            <span className="text-[12px] font-semibold text-success dark:text-emerald-400 whitespace-nowrap">
              A0–C1
            </span>
          </div>
          <span className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Sẵn sàng mở rộng: Thái, Nhật, Trung
          </span>
        </div>
      </aside>
    </>
  );
}
