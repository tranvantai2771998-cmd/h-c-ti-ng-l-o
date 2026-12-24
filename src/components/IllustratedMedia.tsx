import { BookOpen } from 'lucide-react';
import { useState } from 'react';

interface IllustratedMediaProps {
  src: string;
  alt: string;
  fallbackTitle?: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}

export function IllustratedMedia({
  src,
  alt,
  fallbackTitle,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  eager = false,
}: IllustratedMediaProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-light-primary-container via-light-surface-container-low to-light-secondary-container dark:from-dark-primary-container/50 dark:via-dark-surface-container dark:to-dark-secondary-container/40 flex flex-col items-center justify-center gap-1.5 p-3 text-center ${className}`}
      >
        <BookOpen
          className="w-6 h-6 text-light-primary dark:text-dark-primary opacity-80"
          aria-hidden="true"
        />
        {fallbackTitle && (
          <span className="font-label text-[12px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-1">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-light-surface-container dark:bg-dark-surface-container ${className}`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={eager ? 'eager' : 'lazy'}
        onError={() => setFailedSrc(src)}
        className={imgClassName}
      />
    </div>
  );
}
