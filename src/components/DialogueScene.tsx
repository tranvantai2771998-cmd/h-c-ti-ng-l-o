interface DialogueSceneProps {
  /** Tên hình trong public/emoji: người nói trước, rồi tới các vật minh họa. */
  scene: string[];
  alt: string;
  speaker: 'bot' | 'user';
  /** Ô nhỏ: bỏ hình người nói để các vật minh họa đủ lớn. */
  compact?: boolean;
  className?: string;
}

const emojiUrl = (name: string) => `${import.meta.env.BASE_URL}emoji/${name}.svg`;

export function DialogueScene({ scene, alt, speaker, compact = false, className = '' }: DialogueSceneProps) {
  const [person, ...props] = scene;
  const background =
    speaker === 'bot' ? 'from-[#fff1d6] to-[#ffd9b8]' : 'from-[#dff3ff] to-[#cfe0ff]';

  return (
    <div
      role="img"
      aria-label={alt}
      className={`flex justify-center overflow-hidden ${
        compact ? 'flex-wrap items-center content-center gap-1.5 p-2' : 'items-end gap-3 px-4 pt-3'
      } bg-gradient-to-br ${background} ${className}`}
    >
      {!compact && <img src={emojiUrl(person)} alt="" className="h-[92%] w-auto shrink-0" />}
      {props.map((name) => (
        <img
          key={name}
          src={emojiUrl(name)}
          alt=""
          className={compact ? 'w-10 h-10 sm:w-12 sm:h-12' : 'w-14 h-14 self-center shrink-0'}
        />
      ))}
    </div>
  );
}
