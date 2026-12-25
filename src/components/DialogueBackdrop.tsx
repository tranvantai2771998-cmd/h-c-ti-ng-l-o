import type { ReactElement } from 'react';
import type { DialogueSetting } from '../types/laolearn';
import { emojiUrl } from '../utils/emoji';

interface RoomProps {
  wall: string;
  floor: string;
}

function Room({ wall, floor }: RoomProps) {
  return (
    <>
      <path fill={wall} d="M0 0h480v205H0z" />
      <path fill={floor} d="M0 205h480v55H0z" />
      <path fill="#000" opacity=".12" d="M0 203h480v4H0z" />
    </>
  );
}

function Outdoors({ ground }: { ground: string }) {
  return (
    <>
      <path fill="#bfe6fb" d="M0 0h480v260H0z" />
      <circle cx="430" cy="34" r="18" fill="#ffd35c" />
      <path fill="#fff" opacity=".85" d="M40 50a14 14 0 0 1 26-8 12 12 0 0 1 20 8z" />
      <path fill={ground} d="M0 200h480v60H0z" />
    </>
  );
}

function Palm({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path fill="#9a6b3f" d="M-4 200q6-50 0-92h8q6 44 2 92z" />
      <path
        fill="none"
        stroke="#3f9a55"
        strokeWidth="8"
        strokeLinecap="round"
        d="M0 108q-24-20-42 4M0 108q24-20 42 4M0 108q-12-30-34-26M0 108q12-30 34-26M0 108v-34"
      />
    </g>
  );
}

function Window({ x, y = 30 }: { x: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path fill="#fff" d="M0 0h84v72H0z" />
      <path fill="#a9dcf7" d="M5 5h35v62H5zM44 5h35v62H44z" />
    </g>
  );
}

const STREET = (
  <>
    <Outdoors ground="#8d95a1" />
    <path fill="#e9d9b4" d="M186 60h108v142H186z" />
    <path
      fill="#d2bd8c"
      d="M178 54h124v12H178zM196 34h22v20h-22zM262 34h22v20h-22zM226 18h28v36h-28z"
    />
    <path fill="#bfe6fb" d="M216 202v-66a24 24 0 0 1 48 0v66z" />
    <Palm x={120} />
    <Palm x={360} />
    <path stroke="#fff" strokeWidth="5" strokeDasharray="34 22" d="M0 232h480" />
  </>
);

const BACKDROPS: Record<DialogueSetting, ReactElement> = {
  market: (
    <>
      <Outdoors ground="#e7cfa3" />
      <path fill="#a8733f" d="M20 70h8v140h-8zM452 70h8v140h-8z" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <path
          key={i}
          fill={i % 2 ? '#fff' : '#e4573d'}
          d={`M${8 + i * 58} 62h58v24a29 14 0 0 1-58 0z`}
        />
      ))}
      <path fill="#c98a4b" d="M150 168h180v42H150z" />
      {[170, 196, 222, 248, 274, 300].map((x, i) => (
        <circle key={x} cx={x + 4} cy="160" r="13" fill={i % 3 ? '#f7a928' : '#6fb544'} />
      ))}
    </>
  ),
  restaurant: (
    <>
      <Room wall="#fbe3bf" floor="#b9794a" />
      <path fill="#7a4a2b" d="M30 40h110v66H30z" />
      <path stroke="#fff" strokeWidth="4" opacity=".7" d="M44 58h60M44 72h80M44 86h50" />
      <Window x={360} />
      <path stroke="#7a4a2b" strokeWidth="2" d="M240 0v24" />
      <path fill="#e4573d" d="M214 44a26 22 0 0 1 52 0z" />
      <path fill="#8a5530" d="M160 172h160v12H160zM232 184h16v36h-16z" />
      <ellipse cx="205" cy="170" rx="22" ry="6" fill="#fff" />
      <path fill="#fff" d="M262 152h18v20h-18z" />
    </>
  ),
  shop: (
    <>
      <Room wall="#e6e3fb" floor="#c9c2ea" />
      <path fill="#8f82cf" d="M120 40h240v8H120zM120 92h240v8H120z" />
      {[132, 172, 212, 252, 292, 328].map((x, i) => (
        <g key={x}>
          <path fill={['#f2796b', '#5bb5e8', '#ffc84a'][i % 3]} d={`M${x} 14h24v26h-24z`} />
          <path fill={['#6fc08a', '#ffc84a', '#5bb5e8'][i % 3]} d={`M${x} 66h24v26h-24z`} />
        </g>
      ))}
      <path fill="#6a5cb3" d="M165 165h150v45H165z" />
      <path fill="#54479a" d="M158 158h164v9H158z" />
    </>
  ),
  office: (
    <>
      <Room wall="#dfe9f3" floor="#a9b8c9" />
      <Window x={40} />
      <Window x={356} />
      <path fill="#fff" d="M180 26h120v70H180z" />
      <path
        fill="#4c7bd9"
        d="M196 66h14v18h-14zM220 54h14v30h-14zM244 60h14v24h-14zM268 42h14v42h-14z"
      />
      <path fill="#8a6a4f" d="M160 166h160v11H160zM172 177h10v40h-10zM298 177h10v40h-10z" />
      <path fill="#3b4656" d="M216 138h48v28h-48z" />
      <path fill="#9fd0f5" d="M220 142h40v20h-40z" />
    </>
  ),
  home: (
    <>
      <Outdoors ground="#9fd08a" />
      <path fill="#f6e3bd" d="M140 92h200v112H140z" />
      <path fill="#b5512f" d="M120 96 240 30l120 66z" />
      <path fill="#7a4a2b" d="M216 134h48v70h-48z" />
      <path fill="#8ccdf0" d="M158 122h40v34h-40zM282 122h40v34h-40z" />
      <Palm x={60} />
      <Palm x={424} />
    </>
  ),
  street: STREET,
  tuktuk: (
    <>
      {STREET}
      <image href={emojiUrl('auto-rickshaw')} x="188" y="128" width="104" height="104" />
    </>
  ),
  hotel: (
    <>
      <Room wall="#f7e6d3" floor="#c08a5a" />
      <path fill="#a5673a" d="M150 156h180v54H150z" />
      <path fill="#7a4a2b" d="M142 148h196v10H142z" />
      {[186, 222, 258, 294].map((x) => (
        <g key={x}>
          <circle cx={x} cy="46" r="14" fill="#fff" />
          <path stroke="#7a4a2b" strokeWidth="2.5" d={`M${x} 46v-9M${x} 46h6`} />
        </g>
      ))}
      <path fill="#ffc84a" d="M226 146a14 12 0 0 1 28 0z" />
      <path fill="#3f9a55" d="M444 206q-34-40-14-76 8 30 14 76 4-50 24-66 8 40-24 66z" />
    </>
  ),
  clinic: (
    <>
      <Room wall="#dff5f0" floor="#a8d5cb" />
      <path fill="#fff" d="M196 22h88v88h-88z" />
      <path fill="#e4573d" d="M230 38h20v20h20v20h-20v20h-20V78h-20V58h20z" />
      <Window x={372} />
      <path fill="#fff" d="M36 34h84v76H36z" />
      <path fill="#8fcabd" d="M36 68h84v5H36z" />
      <path fill="#f2796b" d="M46 46h12v22H46zM84 80h12v26H84z" />
      <path fill="#5bb5e8" d="M66 46h12v22H66zM56 80h12v26H56z" />
      <path fill="#fff" d="M160 166h160v44H160z" />
      <path fill="#7fbfb1" d="M154 158h172v9H154z" />
    </>
  ),
  river: (
    <>
      <path fill="#ffd9a8" d="M0 0h480v260H0z" />
      <circle cx="240" cy="98" r="32" fill="#ff8a4c" />
      <path fill="#6d8f7c" d="M0 104q90-34 180-8t300-10v26H0z" />
      <path fill="#6fb6d9" d="M0 108h480v86H0z" />
      <path
        stroke="#ffc58f"
        strokeWidth="5"
        strokeLinecap="round"
        d="M204 126h72M216 142h48M226 158h28"
      />
      <path fill="#d9b98a" d="M0 190h480v70H0z" />
      <path fill="#8a5530" d="M190 178h100v9H190zM234 187h12v34h-12z" />
      <Palm x={36} />
    </>
  ),
  phone: (
    <>
      <path fill="#dfe9f3" d="M0 0h240v260H0z" />
      <path fill="#ffe9cf" d="M240 0h240v260H240z" />
      <path fill="#a9b8c9" d="M0 205h240v55H0z" />
      <path fill="#c98f5e" d="M240 205h240v55H240z" />
      <Window x={24} />
      <Window x={372} />
      <path fill="#fff" d="M236 0h8v260h-8z" />
    </>
  ),
};

/** Khung cảnh vẽ sẵn, khổ 480x260, nền đất bắt đầu quanh y = 205. */
export function DialogueBackdrop({ setting }: { setting: DialogueSetting }) {
  return BACKDROPS[setting];
}
