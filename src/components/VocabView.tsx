import {
  Check,
  Eye,
  EyeOff,
  Layers,
  Plus,
  Search,
  Volume2,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { VOCAB_BANK, VOCAB_CATEGORIES } from '../data/vocabBank';
import type { CefrLevel, VocabCategory, VocabWord } from '../types/laolearn';
import { speakLao } from '../utils/audio';
import { LaoMnemonicArt } from './LaoMnemonicArt';

interface VocabViewProps {
  showRoman: boolean;
  srsFronts: Set<string>;
  onAddToSrs: (word: VocabWord) => void;
  onAddManyToSrs: (words: VocabWord[]) => void;
  onGoToSrs: () => void;
}

const CEFR_LEVELS: Array<'all' | CefrLevel> = ['all', 'A0', 'A1', 'A2', 'B1', 'B2', 'C1'];

const CATEGORY_LABELS: Record<VocabCategory, string> = {
  greetings: 'Chào hỏi & Giao tiếp',
  numbers: 'Số đếm & Tiền tệ',
  food: 'Ẩm thực & Đồ uống',
  shopping: 'Đi chợ & Mua sắm',
  family: 'Gia đình & Xưng hô',
  nature: 'Động vật & Thiên nhiên',
  travel: 'Đi lại & Địa điểm',
  time: 'Thời gian & Công việc',
  health: 'Sức khỏe & Đời sống',
  society: 'Xã hội & Văn hóa',
  business: 'Kinh tế & Pháp lý',
  academic: 'Học thuật & Nghị luận',
};

export function VocabView({
  showRoman,
  srsFronts,
  onAddToSrs,
  onAddManyToSrs,
  onGoToSrs,
}: VocabViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<VocabCategory | 'all'>('all');
  const [levelFilter, setLevelFilter] = useState<'all' | CefrLevel>('all');
  const [query, setQuery] = useState('');
  const [hideMeaning, setHideMeaning] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [recentlyAddedBanner, setRecentlyAddedBanner] = useState<string | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: VOCAB_BANK.length };
    for (const word of VOCAB_BANK) {
      counts[word.category] = (counts[word.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredWords = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VOCAB_BANK.filter((word) => {
      if (selectedCategory !== 'all' && word.category !== selectedCategory) return false;
      if (levelFilter !== 'all' && word.level !== levelFilter) return false;
      if (!q) return true;
      return (
        word.vi.toLowerCase().includes(q) ||
        word.lao.toLowerCase().includes(q) ||
        word.latin.toLowerCase().includes(q) ||
        word.phoneticVi.toLowerCase().includes(q) ||
        word.exampleVi.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, levelFilter, query]);

  const unaddedInFilter = useMemo(
    () => filteredWords.filter((word) => !srsFronts.has(word.lao)),
    [filteredWords, srsFronts],
  );

  const totalInSrsCount = useMemo(
    () => VOCAB_BANK.filter((word) => srsFronts.has(word.lao)).length,
    [srsFronts],
  );

  const toggleRevealWord = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleSelfTest = () => {
    setHideMeaning((prev) => !prev);
    setRevealedIds({});
  };

  const handleBulkAdd = () => {
    if (unaddedInFilter.length === 0) return;
    onAddManyToSrs(unaddedInFilter);
    setRecentlyAddedBanner(
      `Đã thêm ${unaddedInFilter.length} từ mới vào bộ thẻ ôn tập SRS.`,
    );
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setLevelFilter('all');
    setQuery('');
  };

  const levelCounts = useMemo(() => {
    const counts: Record<string, number> = { all: VOCAB_BANK.length };
    for (const word of VOCAB_BANK) {
      counts[word.level] = (counts[word.level] ?? 0) + 1;
    }
    return counts;
  }, []);

  return (
    <div className="flex flex-col gap-5">
      {/* Search, Summary & Controls Card */}
      <section className="p-4 sm:p-5 rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <h2 className="font-headline text-[18px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              Thư viện {VOCAB_BANK.length} từ vựng tiếng Lào (A0 → C1)
            </h2>
            <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              Đã lưu {totalInSrsCount}/{VOCAB_BANK.length} từ vào bộ thẻ SRS • Đang hiển thị{' '}
              {filteredWords.length} từ
            </p>
          </div>

          <div className="flex items-center flex-wrap gap-2">
            <button
              type="button"
              onClick={handleBulkAdd}
              disabled={unaddedInFilter.length === 0}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-label text-[13px] font-semibold whitespace-nowrap transition-colors ${
                unaddedInFilter.length > 0
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-95 cursor-pointer'
                  : 'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant opacity-70 cursor-not-allowed'
              }`}
            >
              <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {unaddedInFilter.length > 0
                  ? `Thêm ${unaddedInFilter.length} từ vào SRS`
                  : 'Tất cả đã có trong SRS'}
              </span>
            </button>

            <button
              type="button"
              onClick={onGoToSrs}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high font-label text-[13px] font-semibold whitespace-nowrap cursor-pointer"
            >
              <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Mở ôn tập SRS</span>
            </button>
          </div>
        </div>

        {recentlyAddedBanner && (
          <div className="px-3.5 py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 flex items-center justify-between gap-3">
            <span className="font-body text-[13px] font-medium text-emerald-800 dark:text-emerald-300">
              {recentlyAddedBanner}
            </span>
            <button
              type="button"
              onClick={() => setRecentlyAddedBanner(null)}
              aria-label="Đóng thông báo"
              className="text-emerald-700 dark:text-emerald-300 hover:opacity-80 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Search + Level + Self-test Controls */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
          <div className="relative flex-1 min-w-0">
            <Search
              className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm theo nghĩa Việt, chữ Lào (ví dụ: ສະບາຍດີ) hoặc phiên âm..."
              aria-label="Tìm kiếm từ vựng tiếng Lào"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant font-body text-[14px] focus:outline-none focus:border-light-primary dark:focus:border-dark-primary"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Xóa từ khóa tìm kiếm"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center flex-wrap gap-2 shrink-0">
            {/* Level filter A0 -> C1 */}
            <div
              role="group"
              aria-label="Lọc trình độ CEFR từ A0 đến C1"
              className="inline-flex items-center flex-wrap p-1 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant gap-0.5"
            >
              {CEFR_LEVELS.map((lvl) => {
                const active = levelFilter === lvl;
                const count = levelCounts[lvl] ?? 0;
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setLevelFilter(lvl)}
                    className={`px-2.5 py-1 rounded-lg font-label text-[12px] font-semibold whitespace-nowrap tabular-nums cursor-pointer ${
                      active
                        ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                    }`}
                  >
                    {lvl === 'all' ? 'Mọi cấp' : `${lvl} (${count})`}
                  </button>
                );
              })}
            </div>

            {/* Self-test hide meaning toggle */}
            <button
              type="button"
              onClick={handleToggleSelfTest}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border font-label text-[13px] font-semibold whitespace-nowrap cursor-pointer ${
                hideMeaning
                  ? 'bg-light-secondary-container dark:bg-dark-secondary-container border-light-secondary/40 dark:border-dark-secondary/40 text-light-on-secondary-container dark:text-dark-on-secondary-container'
                  : 'bg-light-surface-container-lowest dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high'
              }`}
            >
              {hideMeaning ? (
                <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <EyeOff className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>{hideMeaning ? 'Đang ẩn nghĩa (Tự ôn)' : 'Ẩn nghĩa để tự ôn'}</span>
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Chủ đề từ vựng"
          className="flex items-center flex-wrap gap-2 pt-1"
        >
          {VOCAB_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            const count = categoryCounts[cat.id] ?? 0;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-label text-[13px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container border border-light-primary/30 dark:border-dark-primary/30'
                    : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant border border-transparent hover:border-light-outline-variant dark:hover:border-dark-outline-variant'
                }`}
              >
                <span>{cat.label}</span>
                <span className="text-[11px] opacity-80 tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Vocabulary Cards Grid */}
      {filteredWords.length === 0 ? (
        <section className="p-10 rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col items-center text-center gap-3">
          <p className="font-headline text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            Không tìm thấy từ vựng phù hợp
          </p>
          <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
            Hãy thử tìm bằng từ khóa khác hoặc đặt lại bộ lọc chủ đề và trình độ.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-1 px-4 py-2 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[13px] font-semibold whitespace-nowrap cursor-pointer"
          >
            Xóa bộ lọc
          </button>
        </section>
      ) : (
        <section
          aria-label="Danh sách từ vựng tiếng Lào"
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {filteredWords.map((word) => {
            const isInSrs = srsFronts.has(word.lao);
            const isMeaningVisible = !hideMeaning || Boolean(revealedIds[word.id]);

            return (
              <article
                key={word.id}
                className="p-4 rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col justify-between gap-3.5 hover:border-light-primary/40 dark:hover:border-dark-primary/40 transition-colors"
              >
                {/* Top row: Picture cue + Lao word + audio */}
                <div className="flex items-start gap-3.5">
                  <LaoMnemonicArt
                    id={word.visualKey}
                    alt={word.vi}
                    imageSrc={word.image}
                    className="w-16 h-16 rounded-xl shrink-0"
                  />

                  <div className="flex-1 min-w-0 flex flex-col gap-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-baseline gap-2 flex-wrap min-w-0">
                        <h3 className="font-lao text-[25px] leading-tight font-semibold text-light-on-surface dark:text-dark-on-surface">
                          {word.lao}
                        </h3>
                        <span className="font-label text-[11px] font-semibold uppercase tracking-wide text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {word.level}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => speakLao(word.lao, 0.75)}
                          title="Nghe chậm 0.75x"
                          className="px-2 py-1 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary font-label text-[11px] font-semibold tabular-nums whitespace-nowrap cursor-pointer"
                        >
                          0.75x
                        </button>
                        <button
                          type="button"
                          onClick={() => speakLao(word.lao, 1)}
                          aria-label={`Nghe phát âm ${word.lao}`}
                          title="Nghe chuẩn 1.0x"
                          className="inline-flex items-center justify-center w-8 h-7 rounded-lg bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container hover:opacity-90 cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {showRoman && (
                      <p className="font-mono text-[13px] text-light-primary dark:text-dark-primary truncate">
                        {word.latin} · {word.phoneticVi}
                      </p>
                    )}

                    {isMeaningVisible ? (
                      <p className="font-body text-[15px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                        {word.vi}
                      </p>
                    ) : (
                      <button
                        type="button"
                        onClick={() => toggleRevealWord(word.id)}
                        className="self-start mt-0.5 px-2.5 py-1 rounded-lg bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface font-label text-[12px] font-medium cursor-pointer"
                      >
                        Chạm để xem nghĩa
                      </button>
                    )}
                  </div>
                </div>

                {/* Example Sentence */}
                <div className="px-3 py-2.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container flex items-start gap-2.5">
                  <button
                    type="button"
                    onClick={() => speakLao(word.exampleLao, 0.85)}
                    aria-label={`Nghe câu ví dụ ${word.exampleLao}`}
                    title="Nghe câu ví dụ"
                    className="mt-0.5 inline-flex items-center justify-center w-7 h-7 rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-light-primary dark:text-dark-primary hover:opacity-85 shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                    <p className="font-lao text-[16px] leading-relaxed text-light-on-surface dark:text-dark-on-surface">
                      {word.exampleLao}
                    </p>
                    {isMeaningVisible ? (
                      <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {word.exampleVi}
                      </p>
                    ) : (
                      <p className="font-body text-[12px] italic text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        Nghĩa câu ví dụ đang ẩn
                      </p>
                    )}
                  </div>
                </div>

                {/* Footer: Category label + Add to SRS action */}
                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <span className="font-label text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                    {CATEGORY_LABELS[word.category]}
                  </span>

                  {isInSrs ? (
                    <span className="inline-flex items-center gap-1 font-label text-[12px] font-semibold text-success dark:text-emerald-400 whitespace-nowrap shrink-0">
                      <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Đã có trong SRS</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onAddToSrs(word)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary hover:text-light-primary dark:hover:text-dark-primary font-label text-[12px] font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Thêm vào SRS</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
