import { BookOpen, CheckCircle2, Eraser, Grid, Lightbulb, Volume2 } from 'lucide-react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  COMPOUNDS,
  CONSONANTS,
  CULTURAL_MEDIA,
  TONE_MARKS,
  TONE_RULES_ROWS,
  VOWELS,
} from '../data/laoPack';
import type { ConsonantClass, ScriptSubTab } from '../types/laolearn';
import { speakLao } from '../utils/audio';
import { revealDetail } from '../utils/scroll';
import { IllustratedMedia } from './IllustratedMedia';
import { LaoMnemonicArt } from './LaoMnemonicArt';

interface ScriptViewProps {
  masteredChars: string[];
  darkMode: boolean;
  onToggleMastered: (charId: string) => void;
}

interface SelectedGlyphDetail {
  id: string;
  visualId: string;
  mnemonicImage?: string;
  char: string;
  phraseToSpeak: string;
  badge: string;
  name: string;
  meaning: string;
  sound: string;
  mnemonicTip: string;
  isMasterable: boolean;
}

const CLASS_META: Record<ConsonantClass, { title: string; badgeClass: string }> = {
  high: {
    title: 'Lớp Cao — ອັກສອນສູງ (6 phụ âm)',
    badgeClass: 'text-light-secondary dark:text-dark-secondary font-semibold',
  },
  mid: {
    title: 'Lớp Trung — ອັກສອນກາງ (8 phụ âm)',
    badgeClass: 'text-light-primary dark:text-dark-primary font-semibold',
  },
  low: {
    title: 'Lớp Thấp — ອັກສອນຕ່ຳ (13 phụ âm)',
    badgeClass: 'text-light-tertiary dark:text-dark-tertiary font-semibold',
  },
};

export function ScriptView({ masteredChars, darkMode, onToggleMastered }: ScriptViewProps) {
  const [subTab, setSubTab] = useState<ScriptSubTab>('consonants');
  const [cardMode, setCardMode] = useState<'picture' | 'compact'>('picture');
  const [showGuide, setShowGuide] = useState(true);
  const [selected, setSelected] = useState<SelectedGlyphDetail>(() => {
    const initial = CONSONANTS[6]; // ກໍ ໄກ່ (Con gà)
    return {
      id: initial.id,
      visualId: initial.id,
      mnemonicImage: initial.mnemonicImage,
      char: initial.char,
      phraseToSpeak: initial.name,
      badge: 'Lớp Trung · ອັກສອນກາງ',
      name: initial.name,
      meaning: initial.meaning,
      sound: `Âm: ${initial.sound} · Đọc: ${initial.vi}`,
      mnemonicTip: initial.mnemonicTip,
      isMasterable: true,
    };
  });

  const detailRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const hasStrokesRef = useRef(false);
  const [strokeCount, setStrokeCount] = useState(0);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hasStrokesRef.current = false;
    setStrokeCount(0);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(280, Math.round(rect.width || 380));
    const height = Math.max(180, Math.round(rect.height || 224));
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }, []);

  const getPointerPos = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    // Khung có thể đổi cỡ sau khi tạo (xoay điện thoại), nên quy đổi về tọa độ vẽ
    const dpr = canvas.getContext('2d')?.getTransform().a || 1;
    return {
      x: ((e.clientX - rect.left) * canvas.width) / dpr / rect.width,
      y: ((e.clientY - rect.top) * canvas.height) / dpr / rect.height,
    };
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    hasStrokesRef.current = true;
    const pos = getPointerPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    ctx.lineWidth = 6.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = darkMode ? '#B7C4FF' : '#0037B0';
    ctx.lineTo(pos.x + 0.1, pos.y + 0.1);
    ctx.stroke();
    setStrokeCount((prev) => prev + 1);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const pos = getPointerPos(e);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  };

  const handlePointerUp = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer already released
    }
  };

  const selectConsonant = (item: (typeof CONSONANTS)[number]) => {
    const badgeMap: Record<ConsonantClass, string> = {
      high: 'Lớp Cao · ອັກສອນສູງ',
      mid: 'Lớp Trung · ອັກສອນກາງ',
      low: 'Lớp Thấp · ອັກສອນຕ່ຳ',
    };
    setSelected({
      id: item.id,
      visualId: item.id,
      mnemonicImage: item.mnemonicImage,
      char: item.char,
      phraseToSpeak: item.name,
      badge: badgeMap[item.cls],
      name: item.name,
      meaning: item.meaning,
      sound: `Âm: ${item.sound} · Đọc: ${item.vi}`,
      mnemonicTip: item.mnemonicTip,
      isMasterable: true,
    });
    clearCanvas();
    revealDetail(detailRef.current);
    speakLao(item.name, 1.0);
  };

  const selectVowel = (v: (typeof VOWELS)[number]) => {
    const matchedConsonant = v.visualKey
      ? CONSONANTS.find((c) => c.id === v.visualKey)
      : undefined;
    setSelected({
      id: v.id,
      visualId: v.visualKey ?? v.id,
      mnemonicImage: matchedConsonant?.mnemonicImage,
      char: v.example,
      phraseToSpeak: v.example,
      badge: `Nguyên âm ${v.length}`,
      name: `Mẫu ${v.char} → ${v.example}`,
      meaning: v.exampleMeaning,
      sound: `Âm: ${v.latin}`,
      mnemonicTip:
        v.mnemonicTip ?? `Ghép phụ âm vào vị trí chữ x để đọc thành âm ${v.latin}.`,
      isMasterable: false,
    });
    clearCanvas();
    revealDetail(detailRef.current);
    speakLao(v.example, 1.0);
  };

  const selectToneMark = (t: (typeof TONE_MARKS)[number]) => {
    setSelected({
      id: t.id,
      visualId: t.id,
      char: t.sample,
      phraseToSpeak: t.sample,
      badge: 'Dấu thanh điệu',
      name: `${t.name} (${t.laoName})`,
      meaning: 'Dấu biến đổi cao độ thanh điệu',
      sound: `Ký hiệu: ${t.mark} · Mẫu: ${t.sample}`,
      mnemonicTip: t.effect,
      isMasterable: false,
    });
    clearCanvas();
    revealDetail(detailRef.current);
    speakLao(t.sample, 1.0);
  };

  const isCurrentMastered = masteredChars.includes(selected.id);
  const masteredConsonantsCount = CONSONANTS.filter((c) => masteredChars.includes(c.id)).length;

  return (
    <div className="flex flex-col gap-6">
      {/* Script Heritage Banner */}
      <div className="relative overflow-hidden rounded-xl border border-light-outline-variant dark:border-dark-outline-variant h-36 sm:h-40">
        <IllustratedMedia
          src={CULTURAL_MEDIA.scriptHeritage}
          alt="Minh họa kinh lá buông, bút tre và hoa Chăm-pa truyền thống Lào"
          fallbackTitle="Di sản Chữ viết Lào"
          eager
          className="w-full h-full"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0c1226]/85 via-[#0c1226]/55 to-transparent"
        />
        <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-end sm:justify-center max-w-xl gap-1">
          <span className="font-label text-[12px] font-semibold text-[#dce1ff]">
            Tập đọc bằng hình ảnh · 27 phụ âm · 28 nguyên âm · 6 thanh điệu
          </span>
          <h2 className="font-headline text-[20px] sm:text-[22px] font-semibold text-white">
            Học chữ Lào dễ nhớ như sách tập đọc tranh
          </h2>
          <p className="hidden sm:block font-body text-[13px] text-white/85">
            Mỗi chữ cái gắn với một hình ảnh quen thuộc và mẹo liên tưởng trực quan giúp người mới nhớ ngay lần đầu.
          </p>
        </div>
      </div>

      {/* Sub-tabs & Picture-Book View Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Phân loại chữ cái Lào"
          className="inline-flex flex-wrap p-1 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant gap-1"
        >
          {(
            [
              { id: 'consonants', label: '27 Phụ âm (3 lớp)' },
              { id: 'compounds', label: '6 Phụ âm ghép' },
              { id: 'vowels', label: '28 Nguyên âm' },
              { id: 'tones', label: '4 Dấu & 6 Thanh điệu' },
            ] as const
          ).map((tab) => {
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSubTab(tab.id)}
                className={`px-3.5 py-2 rounded-lg font-label text-[13px] font-semibold whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-primary dark:text-dark-primary shadow-xs'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          {subTab === 'consonants' && (
            <div className="inline-flex p-1 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant gap-1">
              <button
                type="button"
                onClick={() => setCardMode('picture')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[12px] font-semibold whitespace-nowrap cursor-pointer ${
                  cardMode === 'picture'
                    ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-primary dark:text-dark-primary shadow-xs'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Thẻ tranh</span>
              </button>
              <button
                type="button"
                onClick={() => setCardMode('compact')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[12px] font-semibold whitespace-nowrap cursor-pointer ${
                  cardMode === 'compact'
                    ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-primary dark:text-dark-primary shadow-xs'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                <Grid className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Bảng gọn</span>
              </button>
            </div>
          )}

          <span className="font-label text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums whitespace-nowrap">
            Đã thuộc: {masteredConsonantsCount} / {CONSONANTS.length}
          </span>
        </div>
      </div>

      {/* Main Split: Left 7 cols Matrix / Right 5 cols Picture-Book Card & Handwriting Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 flex flex-col gap-4">
          {subTab === 'consonants' &&
            (['high', 'mid', 'low'] as ConsonantClass[]).map((clsKey) => {
              const items = CONSONANTS.filter((c) => c.cls === clsKey);
              const meta = CLASS_META[clsKey];
              return (
                <div
                  key={clsKey}
                  className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-4 flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                      {meta.title}
                    </h3>
                    <span className={`font-label text-[12px] tabular-nums ${meta.badgeClass}`}>
                      {items.length} chữ
                    </span>
                  </div>

                  {cardMode === 'picture' ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {items.map((item) => {
                        const isMastered = masteredChars.includes(item.id);
                        const isSelected = selected.id === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => selectConsonant(item)}
                            className={`relative p-2.5 rounded-xl border text-left flex items-center gap-2.5 cursor-pointer ${
                              isSelected
                                ? 'border-light-primary dark:border-dark-primary bg-light-primary-container/45 dark:bg-dark-primary-container/30'
                                : isMastered
                                  ? 'border-success bg-success/5 dark:bg-success/10 hover:border-light-primary'
                                  : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container hover:border-light-primary dark:hover:border-dark-primary'
                            }`}
                          >
                            {isMastered && (
                              <CheckCircle2
                                className="absolute top-1.5 right-1.5 w-3.5 h-3.5 text-success dark:text-emerald-400"
                                aria-hidden="true"
                              />
                            )}
                            <LaoMnemonicArt
                              id={item.id}
                              alt={`Minh họa ${item.meaning} cho chữ ${item.char}`}
                              imageSrc={item.mnemonicImage}
                              className="w-12 h-12 rounded-lg shrink-0"
                            />
                            <div className="flex flex-col min-w-0">
                              <div className="flex items-baseline gap-1.5">
                                <span className="font-lao text-[26px] leading-none font-semibold text-light-on-surface dark:text-dark-on-surface">
                                  {item.char}
                                </span>
                                <span className="font-mono text-[11px] font-medium text-light-primary dark:text-dark-primary truncate">
                                  {item.vi}
                                </span>
                              </div>
                              <span className="font-body text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant truncate mt-0.5">
                                {item.meaning}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                      {items.map((item) => {
                        const isMastered = masteredChars.includes(item.id);
                        const isSelected = selected.id === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => selectConsonant(item)}
                            className={`relative p-2.5 rounded-lg border flex flex-col items-center gap-0.5 cursor-pointer ${
                              isSelected
                                ? 'border-light-primary dark:border-dark-primary bg-light-primary-container/50 dark:bg-dark-primary-container/30'
                                : isMastered
                                  ? 'border-success bg-success/5 dark:bg-success/10 hover:border-light-primary'
                                  : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container hover:border-light-primary dark:hover:border-dark-primary'
                            }`}
                          >
                            {isMastered && (
                              <CheckCircle2
                                className="absolute top-1 right-1 w-3.5 h-3.5 text-success dark:text-emerald-400"
                                aria-hidden="true"
                              />
                            )}
                            <span className="font-lao text-[28px] leading-[1.35] text-light-on-surface dark:text-dark-on-surface">
                              {item.char}
                            </span>
                            <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                              {item.vi}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

          {subTab === 'compounds' && (
            <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-5 flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  6 Phụ âm ghép với ຫ (Chuyển âm Thấp sang lớp Cao)
                </h3>
                <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Đặt ຫ trước các phụ âm mũi/lỏng để đọc theo quy tắc thanh điệu của lớp Cao.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {COMPOUNDS.map((c) => {
                  const isMastered = masteredChars.includes(c.id);
                  const isSelected = selected.id === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => selectConsonant(c)}
                      className={`relative p-3.5 rounded-xl border flex flex-col items-center gap-1.5 cursor-pointer ${
                        isSelected
                          ? 'border-light-primary dark:border-dark-primary bg-light-primary-container/50 dark:bg-dark-primary-container/30'
                          : isMastered
                            ? 'border-success bg-success/5 dark:bg-success/10'
                            : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container hover:border-light-primary dark:hover:border-dark-primary'
                      }`}
                    >
                      {isMastered && (
                        <CheckCircle2
                          className="absolute top-2 right-2 w-4 h-4 text-success dark:text-emerald-400"
                          aria-hidden="true"
                        />
                      )}
                      <LaoMnemonicArt
                        id={c.id}
                        alt={c.meaning}
                        className="w-11 h-11 rounded-lg"
                      />
                      <span className="font-lao text-[32px] leading-snug text-light-on-surface dark:text-dark-on-surface">
                        {c.char}
                      </span>
                      <span className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {c.sound}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {subTab === 'vowels' && (
            <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-5 flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  28 Nguyên âm Tiếng Lào (Ngắn &amp; Dài)
                </h3>
                <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Ký hiệu x là vị trí phụ âm đứng. Chạm vào từng nguyên âm để xem từ ví dụ, hình liên tưởng và luyện viết.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {VOWELS.map((v) => {
                  const isSelected = selected.id === v.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => selectVowel(v)}
                      className={`p-3 rounded-xl border flex flex-col items-center gap-1 cursor-pointer ${
                        isSelected
                          ? 'border-light-primary dark:border-dark-primary bg-light-primary-container/50 dark:bg-dark-primary-container/30'
                          : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container hover:border-light-primary dark:hover:border-dark-primary'
                      }`}
                    >
                      <span className="font-lao text-[26px] leading-[1.35] text-light-primary dark:text-dark-primary">
                        {v.char}
                      </span>
                      <span className="font-mono text-[12px] text-light-on-surface dark:text-dark-on-surface text-center">
                        {v.latin}
                      </span>
                      <span className="font-lao text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-center truncate w-full">
                        {v.example} · {v.exampleMeaning.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {subTab === 'tones' && (
            <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-5 sm:p-6 flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  4 Dấu thanh (ວັນນະຍຸດ) &amp; Quy tắc 6 Thanh điệu
                </h3>
                <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Chọn từng dấu thanh để nghe và tập viết kết hợp với phụ âm ກ.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {TONE_MARKS.map((tm) => {
                  const isSelected = selected.id === tm.id;
                  return (
                    <button
                      key={tm.id}
                      type="button"
                      onClick={() => selectToneMark(tm)}
                      className={`p-3 rounded-xl border text-center flex flex-col items-center gap-1 cursor-pointer ${
                        isSelected
                          ? 'border-light-primary dark:border-dark-primary bg-light-primary-container/50 dark:bg-dark-primary-container/30'
                          : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container hover:border-light-primary'
                      }`}
                    >
                      <span className="font-lao text-[32px] leading-tight text-light-primary dark:text-dark-primary">
                        {tm.sample}
                      </span>
                      <span className="font-label text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                        {tm.name}
                      </span>
                      <span className="font-lao text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {tm.laoName}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="font-body text-[14px] leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Thanh điệu tiếng Lào (6 thanh) được quyết định bởi 3 yếu tố:{' '}
                <strong className="text-light-on-surface dark:text-dark-on-surface">
                  Lớp phụ âm (Cao / Trung / Thấp) + Độ dài nguyên âm (Ngắn / Dài) + Dấu thanh
                </strong>
                . Ví dụ: Phụ âm Cao + nguyên âm dài không dấu đọc thành thanh <em>Hỏi-lên</em> (như{' '}
                <span className="font-lao">ສາ</span> = xả), trong khi Phụ âm Thấp + dấu Mai Tho (້)
                tạo thành thanh <em>Ngã-cao</em> (như <span className="font-lao">ມ້າ</span> = mạ/má).
              </p>

              <div className="overflow-x-auto border border-light-outline-variant dark:border-dark-outline-variant rounded-lg">
                <table className="w-full text-left border-collapse text-[13px]">
                  <thead className="bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface">
                    <tr>
                      <th className="py-2.5 px-3 font-semibold border-b border-light-outline-variant dark:border-dark-outline-variant">
                        Lớp phụ âm
                      </th>
                      <th className="py-2.5 px-3 font-semibold border-b border-light-outline-variant dark:border-dark-outline-variant">
                        Không dấu (Mở)
                      </th>
                      <th className="py-2.5 px-3 font-semibold border-b border-light-outline-variant dark:border-dark-outline-variant">
                        Không dấu (Tắc dài)
                      </th>
                      <th className="py-2.5 px-3 font-semibold border-b border-light-outline-variant dark:border-dark-outline-variant">
                        Mai Ek (່)
                      </th>
                      <th className="py-2.5 px-3 font-semibold border-b border-light-outline-variant dark:border-dark-outline-variant">
                        Mai Tho (້)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant/60 dark:divide-dark-outline-variant/60 text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {TONE_RULES_ROWS.map((row) => (
                      <tr key={row.cls}>
                        <td className="py-2.5 px-3 font-lao font-semibold text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                          {row.cls}
                        </td>
                        <td className="py-2.5 px-3">{row.noMarkLive}</td>
                        <td className="py-2.5 px-3">{row.noMarkDeadLong}</td>
                        <td className="py-2.5 px-3">{row.maiEk}</td>
                        <td className="py-2.5 px-3">{row.maiTho}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Right Sticky Picture-Book Reading Card + HTML5 Canvas Handwriting Pad */}
        <aside ref={detailRef} className="lg:col-span-5 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-5 flex flex-col gap-5 lg:sticky lg:top-20">
          {/* Picture-Book Association Flashcard */}
          <div className="flex flex-col gap-3.5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3.5 min-w-0">
                <LaoMnemonicArt
                  id={selected.visualId}
                  alt={`Tranh gợi nhớ ${selected.meaning} cho chữ ${selected.char}`}
                  imageSrc={selected.mnemonicImage}
                  className="w-24 h-24 rounded-xl shrink-0"
                />
                <div className="flex flex-col gap-1 min-w-0">
                  <span className="font-label text-[12px] font-semibold text-light-primary dark:text-dark-primary">
                    {selected.badge}
                  </span>
                  <div className="flex items-baseline gap-2.5 flex-wrap">
                    <span className="font-lao text-[42px] leading-none font-bold text-light-primary dark:text-dark-primary">
                      {selected.char}
                    </span>
                    <span className="font-headline text-[18px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                      {selected.meaning}
                    </span>
                  </div>
                  <span className="font-lao text-[16px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {selected.name}
                  </span>
                  <span className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {selected.sound}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => speakLao(selected.phraseToSpeak, 1.0)}
                  aria-label="Nghe đọc cụm từ gợi nhớ"
                  title="Nghe đọc 1.0x"
                  className="w-9 h-9 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary inline-flex items-center justify-center hover:opacity-90 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => speakLao(selected.phraseToSpeak, 0.75)}
                  aria-label="Nghe đọc chậm 0.75x"
                  title="Nghe chậm 0.75x"
                  className="w-9 h-9 rounded-lg bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-[11px] font-semibold hover:opacity-90 cursor-pointer"
                >
                  0.75
                </button>
              </div>
            </div>

            {/* Beginner Memory Cue Box */}
            <div className="p-3 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/80 dark:border-dark-outline-variant flex items-start gap-2.5">
              <Lightbulb
                className="w-4 h-4 text-light-secondary dark:text-dark-secondary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="font-label text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Gợi ý liên tưởng dễ nhớ
                </span>
                <p className="font-body text-[13px] leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {selected.mnemonicTip}
                </p>
              </div>
            </div>
          </div>

          {/* HTML5 Canvas Handwriting Pad */}
          <div className="flex flex-col gap-2 pt-1 border-t border-light-outline-variant/70 dark:border-dark-outline-variant/70">
            <div className="flex items-center justify-between gap-2 pt-2">
              <span className="font-label text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                Bảng tập viết tay (Đồ nét chữ)
              </span>
              <button
                type="button"
                onClick={() => setShowGuide((prev) => !prev)}
                className="font-label text-[12px] font-semibold text-light-primary dark:text-dark-primary hover:underline cursor-pointer"
              >
                {showGuide ? 'Ẩn chữ mờ' : 'Hiện chữ mờ'}
              </button>
            </div>

            <div className="relative rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container canvas-grid-bg overflow-hidden">
              {showGuide && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute inset-0 flex items-center justify-center font-lao text-light-outline-variant dark:text-dark-outline-variant opacity-45"
                  style={{ fontSize: '132px', lineHeight: 1 }}
                >
                  {selected.char}
                </div>
              )}
              <canvas
                ref={canvasRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="relative z-10 w-full h-52 cursor-crosshair touch-none block"
                aria-label={`Vùng tập viết chữ ${selected.char}`}
              />
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={clearCanvas}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-[13px] font-medium hover:bg-light-surface-container dark:hover:bg-dark-surface-container cursor-pointer whitespace-nowrap"
              >
                <Eraser className="w-4 h-4" aria-hidden="true" />
                <span>Xóa bảng viết</span>
              </button>

              {selected.isMasterable ? (
                <button
                  type="button"
                  onClick={() => onToggleMastered(selected.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-label text-[13px] font-semibold cursor-pointer whitespace-nowrap ${
                    isCurrentMastered
                      ? 'bg-success text-on-success hover:opacity-90'
                      : 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:opacity-90'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>{isCurrentMastered ? 'Đã thuộc chữ này' : 'Đánh dấu đã thuộc'}</span>
                </button>
              ) : (
                <span className="font-label text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {strokeCount > 0 ? `${strokeCount} nét đã vẽ` : 'Chạm để đồ nét'}
                </span>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
