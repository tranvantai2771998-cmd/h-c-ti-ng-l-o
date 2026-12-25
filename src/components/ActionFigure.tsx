import type { ActorPose, Pose } from '../types/laolearn';
import { emojiUrl } from '../utils/emoji';

/** Tọa độ so với giữa thân, x dương là phía người đối diện. */
type Point = [x: number, y: number];

interface PoseShape {
  /** Tay gần người đối diện: khuỷu rồi bàn tay. */
  front: [elbow: Point, hand: Point];
  back?: [elbow: Point, hand: Point];
  /** Chỗ đặt vật cầm và cỡ của nó. */
  item?: [x: number, y: number, size: number];
  mood?: 'sad' | 'sleepy';
  motion?: 'wave' | 'offer' | 'tap';
  finger?: Point;
}

const SHOULDER_Y = 142;
const BACK_ARM: [Point, Point] = [
  [-25, 170],
  [-22, 196],
];
const AT_EAR: PoseShape['front'] = [
  [38, 152],
  [25, 112],
];
const EAR_ITEM: PoseShape['item'] = [27, 104, 26];

const POSES: Record<Pose, PoseShape> = {
  stand: {
    front: [
      [25, 170],
      [22, 196],
    ],
  },
  wave: {
    front: [
      [38, 140],
      [36, 100],
    ],
    motion: 'wave',
  },
  nop: {
    front: [
      [25, 168],
      [4, 146],
    ],
    back: [
      [-25, 168],
      [-4, 146],
    ],
    motion: 'tap',
  },
  sorry: {
    front: [
      [25, 168],
      [4, 146],
    ],
    back: [
      [-25, 168],
      [-4, 146],
    ],
    mood: 'sad',
  },
  ask: {
    front: [
      [36, 166],
      [58, 150],
    ],
    back: [
      [-34, 166],
      [-46, 150],
    ],
    motion: 'offer',
  },
  point: {
    front: [
      [40, 148],
      [64, 146],
    ],
    finger: [76, 146],
    motion: 'offer',
  },
  away: {
    front: [
      [25, 170],
      [22, 196],
    ],
    back: [
      [-40, 136],
      [-62, 114],
    ],
    finger: [-72, 106],
  },
  up: {
    front: [
      [36, 122],
      [44, 90],
    ],
    finger: [47, 78],
  },
  self: {
    front: [
      [33, 168],
      [6, 158],
    ],
    motion: 'tap',
  },
  heart: {
    front: [
      [33, 170],
      [8, 156],
    ],
    back: [
      [-33, 170],
      [-8, 156],
    ],
    motion: 'tap',
  },
  give: {
    front: [
      [36, 170],
      [58, 160],
    ],
    item: [72, 150, 40],
    motion: 'offer',
  },
  take: {
    front: [
      [36, 174],
      [56, 170],
    ],
    back: [
      [-6, 178],
      [40, 178],
    ],
  },
  pay: {
    front: [
      [36, 182],
      [54, 186],
    ],
    item: [62, 184, 34],
    motion: 'offer',
  },
  show: {
    front: [
      [38, 154],
      [46, 128],
    ],
    item: [50, 104, 44],
    motion: 'offer',
  },
  phone: { front: AT_EAR, item: EAR_ITEM },
  phoneaway: {
    front: AT_EAR,
    item: EAR_ITEM,
    back: [
      [-40, 136],
      [-62, 114],
    ],
    finger: [-72, 106],
  },
  phonesorry: {
    front: AT_EAR,
    item: EAR_ITEM,
    back: [
      [-33, 168],
      [-4, 152],
    ],
    mood: 'sad',
  },
  phonesweat: {
    front: AT_EAR,
    item: EAR_ITEM,
    back: [
      [-36, 120],
      [-15, 84],
    ],
    mood: 'sad',
  },
  phonetooth: {
    front: AT_EAR,
    item: EAR_ITEM,
    back: [
      [-34, 146],
      [-15, 114],
    ],
    mood: 'sad',
  },
  think: {
    front: [
      [30, 170],
      [11, 124],
    ],
    back: [
      [-20, 176],
      [22, 172],
    ],
  },
  thumbs: {
    front: [
      [38, 164],
      [50, 138],
    ],

    motion: 'offer',
  },
  no: {
    front: [
      [36, 164],
      [48, 134],
    ],
    back: [
      [-36, 164],
      [-48, 134],
    ],
    mood: 'sad',
    motion: 'wave',
  },
  wait: {
    front: [
      [38, 156],
      [56, 132],
    ],
    motion: 'offer',
  },
  eat: {
    front: [
      [38, 158],
      [22, 122],
    ],
    item: [24, 112, 32],
    motion: 'tap',
  },
  achehead: {
    front: [
      [38, 124],
      [19, 88],
    ],
    back: [
      [-38, 124],
      [-19, 88],
    ],
    mood: 'sad',
  },
  achethroat: {
    front: [
      [32, 166],
      [5, 134],
    ],
    mood: 'sad',
    motion: 'tap',
  },
  cough: {
    front: [
      [34, 154],
      [8, 119],
    ],
    mood: 'sad',
    motion: 'tap',
  },
  sleepy: {
    front: [
      [34, 154],
      [10, 118],
    ],
    mood: 'sleepy',
  },
  sweat: {
    front: [
      [38, 120],
      [14, 82],
    ],
    mood: 'sad',
    motion: 'tap',
  },
  fan: {
    front: [
      [38, 154],
      [34, 116],
    ],
    mood: 'sad',
    motion: 'wave',
  },
  belly: {
    front: [
      [32, 170],
      [8, 178],
    ],
    motion: 'tap',
  },
  write: {
    front: [
      [30, 172],
      [14, 166],
    ],
    back: [
      [-28, 174],
      [-8, 182],
    ],
    motion: 'tap',
  },
  hold: {
    front: [
      [30, 172],
      [20, 180],
    ],
    back: [
      [-30, 172],
      [-20, 180],
    ],
    item: [0, 172, 46],
  },
  shake: {
    front: [
      [40, 160],
      [73, 162],
    ],
    motion: 'tap',
  },
  wear: {
    front: [
      [30, 160],
      [27, 150],
    ],
    back: [
      [-30, 160],
      [-27, 150],
    ],
    item: [0, 172, 74],
  },
  scan: {
    front: [
      [38, 158],
      [56, 140],
    ],
    item: [62, 130, 34],
    motion: 'offer',
  },
  watch: {
    front: [
      [32, 164],
      [8, 152],
    ],
    back: [
      [-30, 172],
      [2, 170],
    ],
    motion: 'tap',
  },
  lean: {
    front: [
      [36, 170],
      [50, 162],
    ],
    finger: [60, 156],
  },
  ride: {
    front: [
      [36, 154],
      [54, 158],
    ],
    back: [
      [-6, 160],
      [46, 162],
    ],
    item: [26, 236, 104],
    motion: 'tap',
  },
};

export interface Look {
  hair: string;
  hairStyle: 'short' | 'long' | 'bun' | 'bald';
  top: string;
  /** Màu váy sinh; bỏ trống thì mặc quần. */
  skirt?: string;
  trousers?: string;
  hat?: 'straw' | 'chef' | 'police' | 'cap';
  extra?: 'tie' | 'coat' | 'apron' | 'overalls';
}

export const LEARNER_LOOK: Look = { hair: '#2b2320', hairStyle: 'short', top: '#ff7a33' };

export const PARTNER_LOOKS: Record<string, Look> = {
  man: { hair: '#2b2320', hairStyle: 'short', top: '#3f8f6b', trousers: '#5b5346' },
  'old-man': { hair: '#c9c9c9', hairStyle: 'bald', top: '#7d9cc4', trousers: '#5b5346' },
  'man-office-worker': { hair: '#2b2320', hairStyle: 'short', top: '#f4f7fb', extra: 'tie' },
  'man-mechanic': {
    hair: '#2b2320',
    hairStyle: 'short',
    top: '#dfe5ec',
    trousers: '#2f6db5',
    hat: 'cap',
    extra: 'overalls',
  },
  woman: { hair: '#2b2320', hairStyle: 'long', top: '#e86a8a', skirt: '#6a3fa0' },
  'old-woman': { hair: '#c9c9c9', hairStyle: 'bun', top: '#b98bd1', skirt: '#4d6b3c' },
  'woman-farmer': {
    hair: '#2b2320',
    hairStyle: 'long',
    top: '#49a36c',
    skirt: '#8c3b2e',
    hat: 'straw',
  },
  'woman-office-worker': { hair: '#2b2320', hairStyle: 'bun', top: '#f4f7fb', skirt: '#2f4f8f' },
  'woman-cook': {
    hair: '#2b2320',
    hairStyle: 'long',
    top: '#f4f7fb',
    skirt: '#a8483a',
    hat: 'chef',
    extra: 'apron',
  },
  'woman-police-officer': {
    hair: '#2b2320',
    hairStyle: 'bun',
    top: '#b9a36b',
    skirt: '#6b5b33',
    hat: 'police',
  },
  'woman-health-worker': {
    hair: '#2b2320',
    hairStyle: 'bun',
    top: '#ffffff',
    skirt: '#3c8c86',
    extra: 'coat',
  },
};

const SKIN = '#eab68a';
const SKIN_SHADE = '#d79c6d';

function Legs({ look }: { look: Look }) {
  if (look.skirt) {
    return (
      <>
        <path stroke={SKIN} strokeWidth="9" strokeLinecap="round" d="M-9 262v18M9 262v18" />
        <path fill={look.skirt} d="M-21 196h42l5 68h-52z" />
        <path fill="#f2c84b" d="M-25.5 250h51l.8 9h-52.6z" />
        <path stroke={look.skirt} strokeWidth="2.5" strokeDasharray="4 4" d="M-25 254.5h50" />
        <path stroke="#4a3527" strokeWidth="7" strokeLinecap="round" d="M-11 284h7M7 284h7" />
      </>
    );
  }
  return (
    <>
      <path
        stroke={look.trousers ?? '#34476b'}
        strokeWidth="18"
        strokeLinecap="round"
        d="M-10 200v70M10 200v70"
      />
      <path stroke="#3a2a20" strokeWidth="9" strokeLinecap="round" d="M-13 283h8M7 283h8" />
    </>
  );
}

function Torso({ look }: { look: Look }) {
  return (
    <>
      <path fill={SKIN_SHADE} d="M-7 118h14v20H-7z" />
      <path fill={look.top} d="M-26 146q2-12 16-13 10 9 20 0 14 1 16 13l-2 58h-48z" />
      {look.extra === 'tie' && <path fill="#c0392b" d="m-4 138 4 4 4-4 1 6 3 34-8 8-8-8 3-34z" />}
      {look.extra === 'apron' && <path fill="#d9534a" d="M-15 160h30l4 62h-38z" />}
      {look.extra === 'overalls' && (
        <path fill="#2f6db5" d="M-16 160h32l8 46h-48zM-17 134h7v30h-7zM10 134h7v30h-7z" />
      )}
      {look.extra === 'coat' && (
        <>
          <path fill="#fff" d="M-26 146q2-12 16-13l-1 97h-18zM26 146q-2-12-16-13l1 97h18z" />
          <path fill="none" stroke="#3c4a5c" strokeWidth="3" d="M-10 134q-2 26 10 28 12-2 10-28" />
          <circle cy="166" r="5" fill="#8a97a8" />
        </>
      )}
    </>
  );
}

function Head({ look, dir, mood, speaking }: HeadProps) {
  const eye = dir * 3;
  return (
    <g>
      {look.hairStyle === 'long' && (
        <path fill={look.hair} d="M-25 98q0-30 25-30t25 30v38h-13V104h-24v32h-13z" />
      )}
      {look.hairStyle === 'bun' && <circle cx={-dir * 14} cy="76" r="10" fill={look.hair} />}
      <circle cy="101" r="23" fill={SKIN} />
      <circle cx={-dir * 22} cy="103" r="5" fill={SKIN_SHADE} />
      {look.hairStyle === 'bald' ? (
        <path fill={look.hair} d="M-24 100q-2-12 5-18l2 10zM24 100q2-12-5-18l-2 10z" />
      ) : (
        <path fill={look.hair} d="M-24 101q-2-28 24-28t24 28q-6-14-20-15-18-1-28 15z" />
      )}
      {look.hat === 'straw' && (
        <path fill="#e8c36a" stroke="#b98d35" strokeWidth="1.5" d="M-42 88Q0 74 42 88L0 56z" />
      )}
      {look.hat === 'chef' && (
        <path
          fill="#fff"
          stroke="#c7cfd8"
          strokeWidth="1.5"
          d="M-19 86V72q-12-4-6-15 6-7 13-2 5-9 12-9t12 9q7-5 13 2 6 11-6 15v14z"
        />
      )}
      {look.hat === 'police' && (
        <>
          <path fill="#6b5b33" d="M-27 80q2-20 27-20t27 20z" />
          <path fill="#3b3220" d="M-25 79h50v7h-50z" />
          <circle cy="72" r="4" fill="#ffd35c" />
        </>
      )}
      {look.hat === 'cap' && (
        <path fill="#2f6db5" d={`M-24 86q0-22 24-22t24 22zM0 82h${dir * 36}v6H0z`} />
      )}

      {mood === 'sleepy' ? (
        <path
          stroke="#2b2320"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
          d={`M${eye - 13} 102q4 3 8 0M${eye + 5} 102q4 3 8 0`}
        />
      ) : (
        <g fill="#2b2320">
          <circle cx={eye - 8} cy="102" r="2.8" />
          <circle cx={eye + 8} cy="102" r="2.8" />
        </g>
      )}
      <path
        stroke="#2b2320"
        strokeWidth="2"
        strokeLinecap="round"
        d={
          mood === 'sad'
            ? `M${eye - 12} 96l7-3M${eye + 12} 96l-7-3`
            : `M${eye - 12} 94h7M${eye + 5} 94h7`
        }
      />
      {speaking ? (
        <ellipse className="figure-mouth" cx={eye} cy="113" rx="5" ry="4.5" fill="#8c2f2f" />
      ) : (
        <path
          fill="none"
          stroke="#8c2f2f"
          strokeWidth="2.5"
          strokeLinecap="round"
          d={mood ? `M${eye - 5} 115q5-4 10 0` : `M${eye - 6} 111q6 6 12 0`}
        />
      )}
    </g>
  );
}

interface HeadProps {
  look: Look;
  dir: 1 | -1;
  mood?: PoseShape['mood'];
  speaking: boolean;
}

interface ArmProps {
  shoulder: Point;
  joints: [Point, Point];
  dir: 1 | -1;
  sleeve: string;
  finger?: Point;
}

function Arm({ shoulder, joints: [elbow, hand], dir, sleeve, finger }: ArmProps) {
  const at = ([x, y]: Point) => `${x * dir} ${y}`;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path stroke={SKIN_SHADE} strokeWidth="12" d={`M${at(elbow)}L${at(hand)}`} />
      <path stroke={SKIN} strokeWidth="9.5" d={`M${at(elbow)}L${at(hand)}`} />
      <path stroke="#00000022" strokeWidth="16" d={`M${at(shoulder)}L${at(elbow)}`} />
      <path stroke={sleeve} strokeWidth="13.5" d={`M${at(shoulder)}L${at(elbow)}`} />
      {finger && <path stroke={SKIN} strokeWidth="6" d={`M${at(hand)}L${at(finger)}`} />}
      <circle cx={hand[0] * dir} cy={hand[1]} r="7.5" fill={SKIN} stroke={SKIN_SHADE} />
    </g>
  );
}

/** Nét nhấn quanh người cho các hành động khó thấy chỉ bằng tay. */
function Effects({ pose, dir }: { pose: Pose; dir: 1 | -1 }) {
  switch (pose) {
    case 'cough':
      return (
        <path
          stroke="#7a8796"
          strokeWidth="3"
          strokeLinecap="round"
          d={`M${dir * 32} 112h${dir * 10}M${dir * 30} 120l${dir * 9} 5M${dir * 30} 104l${dir * 9}-5`}
        />
      );
    case 'achehead':
    case 'phonetooth':
    case 'achethroat': {
      const [x, y] =
        pose === 'achehead' ? [0, 62] : pose === 'achethroat' ? [dir * 34, 130] : [-dir * 40, 112];
      return (
        <path
          stroke="#e0312f"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          d={`M${x - 9} ${y - 8}l6 6-4 4 8 6M${x + 5} ${y - 9}l4 6-4 4 6 6`}
        />
      );
    }
    case 'sweat':
    case 'phonesweat':
    case 'fan':
      return (
        <path
          fill="#4aa8e8"
          d={`M${-dir * 31} 84q6 9 0 12-7-2 0-12zM${-dir * 35} 104q6 9 0 12-7-2 0-12zM${dir * 33} 98q6 9 0 12-7-2 0-12z`}
        />
      );
    case 'sleepy':
      return (
        <text x={dir * 28} y="80" fontSize="22" fontWeight="700" fill="#5570b8" textAnchor="middle">
          z Z
        </text>
      );
    default:
      return null;
  }
}

const PROP_BY_POSE: Partial<Record<Pose, { name: string; box: [number, number, number] }>> = {
  heart: { name: 'red-heart', box: [0, 152, 26] },
  write: { name: 'clipboard', box: [2, 174, 38] },
  thumbs: { name: 'thumbs-up', box: [51, 128, 30] },
  watch: { name: 'alarm-clock', box: [4, 166, 22] },
};

interface ActionFigureProps {
  look: Look;
  x: number;
  /** 1: quay sang phải, -1: quay sang trái. */
  dir: 1 | -1;
  actor: ActorPose;
  speaking: boolean;
}

/** Nhân vật cả người, tay làm đúng hành động của câu nói. Chân chạm y = 288. */
export function ActionFigure({ look, x, dir, actor, speaking }: ActionFigureProps) {
  const [poseName, itemName] = actor.split(':') as [Pose, string | undefined];
  const pose = POSES[poseName];
  const builtIn = PROP_BY_POSE[poseName];
  const box = builtIn?.box ?? pose.item;
  const prop = builtIn?.name ?? itemName;
  const isRiding = poseName === 'ride';
  const image = prop && box && (
    <image
      href={emojiUrl(prop)}
      x={box[0] * dir - box[2] / 2}
      y={box[1] - box[2] / 2}
      width={box[2]}
      height={box[2]}
    />
  );
  const backFinger = pose.finger && pose.finger[0] < 0 ? pose.finger : undefined;
  const frontFinger = backFinger ? undefined : pose.finger;

  return (
    <g transform={`translate(${x} 0)`} data-pose={poseName}>
      <ellipse cy="288" rx="34" ry="5" fill="#000" opacity=".15" />
      <Legs look={look} />
      <Torso look={look} />
      <Head look={look} dir={dir} mood={pose.mood} speaking={speaking} />
      {poseName === 'wear' && image}
      <Arm
        shoulder={[-20, SHOULDER_Y]}
        joints={pose.back ?? BACK_ARM}
        dir={dir}
        sleeve={look.top}
        finger={backFinger}
      />
      <g
        className={pose.motion && `figure-${pose.motion}`}
        style={{ transformOrigin: `${20 * dir}px ${SHOULDER_Y}px` }}
      >
        {poseName !== 'wear' && !isRiding && image}
        <Arm
          shoulder={[20, SHOULDER_Y]}
          joints={pose.front}
          dir={dir}
          sleeve={look.top}
          finger={frontFinger}
        />
      </g>
      {isRiding && image}
      <Effects pose={poseName} dir={dir} />
    </g>
  );
}
