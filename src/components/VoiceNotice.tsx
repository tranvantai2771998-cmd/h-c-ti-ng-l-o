import { VolumeX, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NO_LAO_VOICE_EVENT } from '../utils/audio';

export function VoiceNotice() {
  const [state, setState] = useState<'idle' | 'shown' | 'dismissed'>('idle');

  useEffect(() => {
    const show = () => setState((prev) => (prev === 'dismissed' ? prev : 'shown'));
    window.addEventListener(NO_LAO_VOICE_EVENT, show);
    return () => window.removeEventListener(NO_LAO_VOICE_EVENT, show);
  }, []);

  if (state !== 'shown') return null;

  return (
    <div
      role="status"
      className="sticky top-20 z-10 flex items-start gap-3 p-4 rounded-xl border border-light-secondary/40 dark:border-dark-secondary/40 bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container"
    >
      <VolumeX className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
      <p className="flex-1 font-body text-[14px]">
        <strong>Trình duyệt này chưa có giọng đọc tiếng Lào.</strong> Để nghe phát âm, hãy mở trang
        bằng Microsoft Edge trên máy tính và có kết nối mạng. Các phần khác vẫn dùng bình thường.
      </p>
      <button
        type="button"
        onClick={() => setState('dismissed')}
        aria-label="Đóng thông báo"
        className="shrink-0 cursor-pointer hover:opacity-70"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
