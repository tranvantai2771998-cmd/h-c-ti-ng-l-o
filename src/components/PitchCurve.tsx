const WIDTH = 320;
const HEIGHT = 90;
const PADDING = 10;
const MAX_SEMITONES = 7;

type Curve = Array<number | null>;

function toPath(curve: Curve): string {
  const step = (WIDTH - 2 * PADDING) / Math.max(1, curve.length - 1);
  let path = '';
  let drawing = false;
  curve.forEach((value, i) => {
    if (value === null) {
      drawing = false;
      return;
    }
    const clamped = Math.max(-MAX_SEMITONES, Math.min(MAX_SEMITONES, value));
    const y = HEIGHT / 2 - (clamped / MAX_SEMITONES) * (HEIGHT / 2 - 5);
    path += `${drawing ? 'L' : 'M'}${(PADDING + i * step).toFixed(1)} ${y.toFixed(1)}`;
    drawing = true;
  });
  return path;
}

export function PitchCurve({ sample, learner }: { sample: Curve; learner: Curve }) {
  return (
    <figure className="flex flex-col gap-1">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label="Đường ngữ điệu của giọng mẫu và của bạn"
        className="w-full max-w-md rounded-lg bg-[#101a3a]"
      >
        <path d={toPath(sample)} fill="none" stroke="#ffc629" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d={toPath(learner)} fill="none" stroke="#7fd1ff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <figcaption className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
        Đường vàng: giọng mẫu. Đường xanh: giọng bạn. Uốn giọng lên xuống theo đường vàng.
      </figcaption>
    </figure>
  );
}
