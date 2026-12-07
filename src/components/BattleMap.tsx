import type { ReactNode } from 'react';
import type { BattleSlug } from '../data/types';

const meta: Record<BattleSlug, { title: string; date: string; note: string }> = {
  narva: {
    title: 'Нарва · осада и деблокада',
    date: '30 ноября 1700',
    note: 'Русские войска стоят в осадных линиях к западу от Нарвы. Карл XII атакует с запада, при сильном ветре и метели; мост через Нарову рушится.',
  },
  lesnaya: {
    title: 'Лесная · бой у обоза',
    date: '9 октября 1708',
    note: 'Шведская колонна с обозом растянулась по дороге. Русский корволант атакует с нескольких направлений, обоз превращается в вагенбург.',
  },
  poltava: {
    title: 'Полтава · редуты и лагерь',
    date: '8 июля 1709',
    note: 'Шведы наступают с юго-запада через линию редутов к русскому лагерю у Яковцов. Полтава остаётся на правом берегу Ворсклы.',
  },
};

type Props = {
  variant: BattleSlug;
};

export default function BattleMap({ variant }: Props) {
  const info = meta[variant];
  return (
    <figure className="w-full min-w-0 border border-gold/25 bg-parchment p-2 text-graphite sm:p-3">
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2 px-1 pt-1">
        <div>
          <p className="font-mono text-[9px] tracking-[0.2em] text-[#7a5c34] uppercase">
            Современная учебная реконструкция
          </p>
          <h3 className="mt-1 font-display text-2xl leading-none text-[#23241f] sm:text-3xl">
            {info.title}
          </h3>
        </div>
        <p className="font-mono text-[9px] tracking-[0.16em] text-[#5c5a4e] uppercase">
          {info.date}
        </p>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 960 620"
          role="img"
          aria-label={`Схема сражения: ${info.title}. ${info.note}`}
          className="block h-auto w-full min-w-[600px]"
        >
          <title>{`Схема: ${info.title}`}</title>
          <desc>
            {info.note} Схема создана для учебного проекта и не является старинной картой; она
            обобщает расположение войск и не служит для измерения расстояний.
          </desc>
          <defs>
            <pattern id={`field-${variant}`} width="8" height="8" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="0.75" fill="#b9a781" opacity="0.45" />
            </pattern>
            <marker
              id={`arrow-gold-${variant}`}
              markerWidth="10"
              markerHeight="10"
              refX="8"
              refY="5"
              orient="auto"
            >
              <path d="M0 0 L10 5 L0 10 Z" fill="#8a6a35" />
            </marker>
            <marker
              id={`arrow-wine-${variant}`}
              markerWidth="10"
              markerHeight="10"
              refX="8"
              refY="5"
              orient="auto"
            >
              <path d="M0 0 L10 5 L0 10 Z" fill="#7d2b31" />
            </marker>
            <marker
              id={`arrow-ink-${variant}`}
              markerWidth="8"
              markerHeight="8"
              refX="7"
              refY="4"
              orient="auto"
            >
              <path d="M0 0 L8 4 L0 8 Z" fill="#3a3a30" />
            </marker>
          </defs>

          <rect width="960" height="620" fill="#ece1c9" />
          <rect width="960" height="620" fill={`url(#field-${variant})`} />
          <rect x="10" y="10" width="940" height="600" fill="none" stroke="#8a6a35" strokeWidth="1" />
          <rect
            x="16"
            y="16"
            width="928"
            height="588"
            fill="none"
            stroke="#8a6a35"
            strokeOpacity="0.3"
          />

          {variant === 'narva' && <NarvaMap />}
          {variant === 'lesnaya' && <LesnayaMap />}
          {variant === 'poltava' && <PoltavaMap />}

          <g
            fontFamily="'JetBrains Mono', monospace"
            fill="#5c5a4e"
            fontSize="9"
            letterSpacing="1.4"
          >
            <text x="34" y="594">
              СХЕМА ОБОБЩАЕТ РАСПОЛОЖЕНИЕ ВОЙСК · НЕ ЯВЛЯЕТСЯ ИСТОРИЧЕСКОЙ КАРТОЙ
            </text>
            <text x="926" y="594" textAnchor="end">
              МАСШТАБ УСЛОВНЫЙ
            </text>
          </g>
        </svg>
      </div>

      <p className="px-1 pt-1 font-mono text-[8px] tracking-[0.14em] text-[#5c5a4e] uppercase sm:hidden">
        Схему можно прокручивать по горизонтали →
      </p>
      <div className="grid gap-2 px-1 pb-1 pt-3 sm:grid-cols-[1fr_auto] sm:items-center">
        <p className="text-[12px] leading-relaxed text-[#4a4a40]">{info.note}</p>
        <div className="flex flex-wrap gap-4 font-mono text-[9px] tracking-[0.12em] text-[#4a4a40] uppercase">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 bg-[#8a6a35]" /> Русские
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 bg-[#7d2b31]" /> Шведы
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 border border-[#3a3a30] bg-transparent" /> Укрепления
          </span>
        </div>
      </div>
    </figure>
  );
}

/* ------------------------------------------------------------------ atoms */

const DISPLAY = "'Golos Text', sans-serif";
const MONO = "'JetBrains Mono', monospace";

function NorthArrow({ x = 900, y = 80 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`} fontFamily={MONO}>
      <path d="M0 34 L0 -20" stroke="#3a3a30" strokeWidth="1.2" />
      <path d="M0 -26 L-6 -12 L0 -16 L6 -12 Z" fill="#3a3a30" />
      <text x="0" y="50" textAnchor="middle" fontSize="10" fill="#3a3a30" letterSpacing="1">
        С
      </text>
    </g>
  );
}

function Label({
  x,
  y,
  children,
  size = 13,
  fill = '#2b2a24',
  anchor = 'start',
  weight = 500,
  mono = false,
  spacing,
  rotate,
  italic = false,
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  fill?: string;
  anchor?: 'start' | 'middle' | 'end';
  weight?: number;
  mono?: boolean;
  spacing?: number;
  rotate?: number;
  italic?: boolean;
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fill={fill}
      textAnchor={anchor}
      fontWeight={weight}
      fontFamily={mono ? MONO : DISPLAY}
      fontStyle={italic ? 'italic' : undefined}
      letterSpacing={spacing ?? (mono ? 1.1 : 0)}
      transform={rotate === undefined ? undefined : `rotate(${rotate} ${x} ${y})`}
    >
      {children}
    </text>
  );
}

function Forest({
  x,
  y,
  w,
  h,
  id,
  label,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  id: string;
  label?: string;
}) {
  const clip = `forest-clip-${id}-${Math.round(x)}-${Math.round(y)}`;
  const trees: ReactNode[] = [];
  const stepX = 17;
  const stepY = 16;
  for (let row = 0; row * stepY < h - 4; row += 1) {
    for (let col = 0; col * stepX < w - 6; col += 1) {
      const jitterX = ((row * 7 + col * 13) % 5) - 2;
      const jitterY = ((row * 11 + col * 5) % 5) - 2;
      const tx = x + 7 + col * stepX + jitterX;
      const ty = y + 12 + row * stepY + jitterY;
      if (tx > x + w - 5 || ty > y + h - 4) continue;
      trees.push(
        <g key={`${row}-${col}`} transform={`translate(${tx} ${ty})`}>
          <path d="M0 -6 L-5 1.5 L5 1.5 Z" fill="#8ba07f" opacity="0.34" />
          <path d="M0 0.5 L-6.2 9 L6.2 9 Z" fill="#7f947e" opacity="0.36" />
          <path d="M0 9 L0 12" stroke="#6d7f63" strokeWidth="0.8" opacity="0.32" />
        </g>,
      );
    }
  }
  return (
    <g>
      <defs>
        <clipPath id={clip}>
          <rect x={x} y={y} width={w} height={h} rx="26" />
        </clipPath>
      </defs>
      <rect x={x} y={y} width={w} height={h} rx="26" fill="#dfe5d6" opacity="0.55" />
      <g clipPath={`url(#${clip})`}>{trees}</g>
      {label && (
        <Label x={x + w / 2} y={y + h - 10} anchor="middle" size={9} mono fill="#5a6a51">
          {label}
        </Label>
      )}
    </g>
  );
}

function Water({ d, width = 28, label }: { d: string; width?: number; label?: ReactNode }) {
  return (
    <g>
      <path d={d} fill="none" stroke="#c3d6d0" strokeWidth={width} strokeLinecap="round" />
      <path
        d={d}
        fill="none"
        stroke="#7d9a92"
        strokeWidth="0.9"
        strokeDasharray="7 9"
        opacity="0.75"
      />
      {label}
    </g>
  );
}

function Unit({
  x,
  y,
  color,
  rows = 3,
  cols = 5,
  cell = 9,
  gap = 3,
  rotate,
}: {
  x: number;
  y: number;
  color: string;
  rows?: number;
  cols?: number;
  cell?: number;
  gap?: number;
  rotate?: number;
}) {
  const w = cols * (cell + gap) - gap;
  const h = rows * (cell + gap) - gap;
  return (
    <g
      transform={rotate === undefined ? undefined : `rotate(${rotate} ${x + w / 2} ${y + h / 2})`}
      opacity="0.92"
    >
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => (
          <rect
            key={`${r}-${c}`}
            x={x + c * (cell + gap)}
            y={y + r * (cell + gap)}
            width={cell}
            height={cell}
            fill={color}
            rx="0.8"
          />
        )),
      )}
    </g>
  );
}

function Wagon({ x, y, angle = 0 }: { x: number; y: number; angle?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <rect x="0" y="0" width="26" height="12" fill="#c9b38a" stroke="#5b4a33" strokeWidth="1" />
      <path d="M0 0 L26 12 M26 0 L0 12" stroke="#5b4a33" strokeWidth="0.7" opacity="0.45" />
      <circle cx="7" cy="14" r="3.4" fill="none" stroke="#5b4a33" strokeWidth="1.2" />
      <circle cx="20" cy="14" r="3.4" fill="none" stroke="#5b4a33" strokeWidth="1.2" />
    </g>
  );
}

function Town({
  x,
  y,
  w = 54,
  h = 40,
  label,
  labelY,
  sub,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  label: string;
  labelY?: number;
  sub?: string;
}) {
  const crenels = Math.max(3, Math.round(w / 14));
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#cdb98d" stroke="#3a3a30" strokeWidth="1.5" />
      <rect
        x={x + w * 0.32}
        y={y + h * 0.28}
        width={w * 0.36}
        height={h * 0.44}
        fill="#ece1c9"
        stroke="#3a3a30"
        strokeWidth="0.9"
      />
      {Array.from({ length: crenels }).map((_, i) => (
        <rect
          key={i}
          x={x + 3 + i * ((w - 6) / crenels)}
          y={y - 5}
          width={(w - 6) / crenels / 1.8}
          height="5"
          fill="#cdb98d"
          stroke="#3a3a30"
          strokeWidth="0.9"
        />
      ))}
      <Label x={x + w / 2} y={labelY ?? y - 14} anchor="middle" size={14} weight={600} spacing={1}>
        {label}
      </Label>
      {sub && (
        <Label x={x + w / 2} y={y + h + 16} anchor="middle" size={8.5} mono fill="#5c5a4e">
          {sub}
        </Label>
      )}
    </g>
  );
}

/* ------------------------------------------------------------------ Narva */

function NarvaMap() {
  return (
    <g>
      <Forest x={790} y={44} w={140} h={96} id="narva" />
      <Forest x={742} y={468} w={168} h={100} id="narva" label="ЛЕСА И БОЛОТА" />

      <Water
        d="M636 0 C 626 120, 660 210, 648 330 C 640 440, 662 540, 652 620"
        width={30}
        label={
          <>
            <Label x={620} y={118} anchor="end" size={9} mono fill="#4d6a64">
              р. НАРОВА
            </Label>
            <path d="M624 122 L652 132" stroke="#6f8d85" strokeWidth="0.9" />
          </>
        }
      />

      {/* Narva fortress, west bank */}
      <Town x={536} y={292} w={68} h={50} label="НАРВА" labelY={276} />
      <Label x={570} y={368} anchor="middle" size={8.5} mono fill="#5c5a4e">
        КРЕПОСТЬ · ~1 900 ЧЕЛ.
      </Label>

      {/* Ivangorod, east bank */}
      <Town x={680} y={300} w={50} h={38} label="ИВАНГОРОД" labelY={286} />

      {/* bridge, collapsed */}
      <g>
        <rect x="604" y="310" width="76" height="9" fill="#c9a96f" stroke="#5b4a33" strokeWidth="0.8" />
        <path d="M628 300 L660 332 M660 300 L628 332" stroke="#7d2b31" strokeWidth="2.4" />
        <Label x={644} y={352} anchor="middle" size={8} mono fill="#7d2b31" spacing={0.8}>
          МОСТ РУХНУЛ
        </Label>
      </g>

      {/* siege lines west of the fortress */}
      <g>
        <path
          d="M534 236 C 448 248, 412 282, 412 322 C 412 366, 450 400, 530 412"
          fill="none"
          stroke="#8a6a35"
          strokeWidth="2"
          strokeDasharray="7 5"
        />
        <path
          d="M536 226 C 436 240, 400 280, 400 322 C 400 368, 440 408, 532 422"
          fill="none"
          stroke="#8a6a35"
          strokeWidth="0.8"
          strokeOpacity="0.45"
        />
        <path d="M474 244 L466 232 M448 254 L438 242 M430 272 L418 262 M420 296 L406 290" stroke="#8a6a35" strokeWidth="1.6" />
        <path d="M534 236 C 540 258, 544 276, 546 292" fill="none" stroke="#8a6a35" strokeWidth="1.4" strokeDasharray="4 5" />
        <path d="M530 412 C 538 392, 544 368, 548 344" fill="none" stroke="#8a6a35" strokeWidth="1.4" strokeDasharray="4 5" />
        <Label x={438} y={330} size={9} mono fill="#8a6a35" rotate={-90} spacing={1}>
          ОСАДНЫЕ ЛИНИИ
        </Label>
      </g>

      {/* Russian camps */}
      <g>
        <rect x="250" y="190" width="122" height="66" fill="#dcc9a1" stroke="#8a6a35" strokeWidth="1.2" />
        <rect x="257" y="197" width="108" height="52" fill="none" stroke="#8a6a35" strokeDasharray="5 4" strokeWidth="0.9" />
        <Label x={311} y={218} anchor="middle" size={10.5} weight={600} spacing={0.6}>
          РУССКИЙ ЛАГЕРЬ
        </Label>
        <Label x={311} y={236} anchor="middle" size={8} mono fill="#5c5a4e">
          ПЕХОТА · ОБОЗ
        </Label>

        <rect x="250" y="400" width="122" height="66" fill="#dcc9a1" stroke="#8a6a35" strokeWidth="1.2" />
        <rect x="257" y="407" width="108" height="52" fill="none" stroke="#8a6a35" strokeDasharray="5 4" strokeWidth="0.9" />
        <Label x={311} y={424} anchor="middle" size={10.5} weight={600} spacing={0.6}>
          РУССКИЙ ЛАГЕРЬ
        </Label>
        <Label x={311} y={441} anchor="middle" size={7.6} mono fill="#5c5a4e">
          АРТИЛЛЕРИЯ
        </Label>
        <Label x={311} y={453} anchor="middle" size={7.6} mono fill="#5c5a4e">
          195 ОРУДИЙ
        </Label>
      </g>

      {/* Swedish attack from the west */}
      <g stroke="#7d2b31" strokeWidth="2.4" fill="none">
        <path d="M188 214 C 208 216, 222 220, 244 222" markerEnd="url(#arrow-wine-narva)" />
        <path d="M188 446 C 208 444, 222 442, 244 440" markerEnd="url(#arrow-wine-narva)" />
      </g>
      <Unit x={110} y={170} color="#7d2b31" rows={3} cols={5} />
      <Unit x={110} y={420} color="#7d2b31" rows={3} cols={5} />
      <Label x={110} y={118} size={16} weight={600} fill="#7d2b31" spacing={1.6}>
        ШВЕДЫ
      </Label>
      <Label x={110} y={138} size={8.6} mono fill="#7d2b31">
        КАРЛ XII · 8,4–10,5 ТЫС. · 37 ОРУДИЙ
      </Label>

      {/* wind from the west, with snow */}
      <g stroke="#4d6a64" strokeWidth="1.1" fill="none" opacity="0.8">
        <path d="M62 522 C 88 514, 104 530, 130 522 S 172 514, 198 522" />
        <path d="M62 540 C 88 532, 104 548, 130 540 S 172 532, 198 540" />
        <path d="M62 558 C 88 550, 104 566, 130 558 S 172 550, 198 558" />
      </g>
      <Label x={62} y={506} size={8.6} mono fill="#4d6a64">
        МЕТЕЛЬ · ВЕТЕР С ЗАПАДА
      </Label>

      <Label x={250} y={492} size={8.6} mono fill="#5c5a4e">
        РУССКИЕ · 34–40 ТЫС. · 195 ОРУДИЙ
      </Label>

      <NorthArrow x={906} y={206} />
    </g>
  );
}

/* ---------------------------------------------------------------- Lesnaya */

function LesnayaMap() {
  const road = 'M62 128 C 240 172, 330 210, 466 266 C 560 305, 636 336, 760 382';
  return (
    <g>
      <Forest x={150} y={212} w={124} h={86} id="lesnaya" />
      <Forest x={56} y={520} w={190} h={56} id="lesnaya" label="ЛЕСА И БОЛОТА" />
      <Forest x={562} y={56} w={112} h={72} id="lesnaya" />

      <Water
        d="M710 0 C 692 140, 720 260, 702 380 C 688 480, 712 560, 700 620"
        width={24}
        label={
          <>
            <Label x={694} y={208} anchor="end" size={9} mono fill="#4d6a64">
              р. ЛЕСНЯНКА
            </Label>
            <path d="M698 212 L716 224" stroke="#6f8d85" strokeWidth="0.9" />
          </>
        }
      />
      <Label x={736} y={316} size={8.6} mono fill="#5c5a4e">
        К ПРОПОЙСКУ
      </Label>

      {/* road */}
      <path d={road} fill="none" stroke="#d3bf94" strokeWidth="17" strokeLinecap="round" />
      <path d={road} fill="none" stroke="#5b4a33" strokeWidth="1" strokeDasharray="9 8" opacity="0.65" />
      <g>
        <path d="M690 350 L714 360" stroke="#8a6a35" strokeWidth="3" />
        <path d="M690 357 L714 367" stroke="#8a6a35" strokeWidth="3" />
      </g>

      {/* village */}
      <g>
        <g transform="translate(430 214)">
          <path d="M0 14 L14 0 L28 14 V30 H0 Z" fill="#cdb98d" stroke="#3a3a30" strokeWidth="1.2" />
          <path d="M-3 14 L14 -2 L31 14" fill="none" stroke="#3a3a30" strokeWidth="1.2" />
        </g>
        <g transform="translate(468 228)">
          <path d="M0 12 L12 0 L24 12 V26 H0 Z" fill="#cdb98d" stroke="#3a3a30" strokeWidth="1.2" />
          <path d="M-3 12 L12 -2 L27 12" fill="none" stroke="#3a3a30" strokeWidth="1.2" />
        </g>
        <g transform="translate(438 250)">
          <path d="M0 12 L12 0 L24 12 V26 H0 Z" fill="#cdb98d" stroke="#3a3a30" strokeWidth="1.2" />
          <path d="M-3 12 L12 -2 L27 12" fill="none" stroke="#3a3a30" strokeWidth="1.2" />
        </g>
        <Label x={462} y={196} anchor="middle" size={15} weight={600} spacing={1.4}>
          ЛЕСНАЯ
        </Label>
      </g>

      {/* wagon laager */}
      <g>
        <rect x="330" y="336" width="272" height="126" fill="#e0cfa6" stroke="#3a3a30" strokeWidth="1.4" />
        <rect
          x="338"
          y="344"
          width="256"
          height="110"
          fill="none"
          stroke="#3a3a30"
          strokeDasharray="5 4"
          strokeOpacity="0.55"
        />
        {[0, 1, 2].map((row) =>
          [0, 1, 2, 3, 4].map((col) => (
            <Wagon key={`${row}-${col}`} x={348 + col * 48} y={352 + row * 32} angle={row === 1 ? 7 : 0} />
          )),
        )}
        <Label x={466} y={486} anchor="middle" size={12} weight={600} fill="#7d2b31" spacing={0.8}>
          ВАГЕНБУРГ · ОБОЗ
        </Label>
        <Label x={466} y={503} anchor="middle" size={8.4} mono fill="#7d2b31">
          4,5–7 ТЫС. ПОВОЗОК · 16 ОРУДИЙ
        </Label>
      </g>

      {/* Swedish column on the road */}
      <g>
        <Unit x={168} y={164} color="#7d2b31" rows={3} cols={4} cell={8} gap={3} rotate={18} />
        <Unit x={238} y={196} color="#7d2b31" rows={3} cols={4} cell={8} gap={3} rotate={18} />
        <Unit x={308} y={228} color="#7d2b31" rows={3} cols={4} cell={8} gap={3} rotate={18} />
        <Label x={110} y={104} size={16} weight={600} fill="#7d2b31" spacing={1.6}>
          ШВЕДЫ
        </Label>
        <Label x={110} y={124} size={8.6} mono fill="#7d2b31">
          ЛЕВЕНГАУПТ · ~13 ТЫС. · 16 ОРУДИЙ
        </Label>
      </g>

      {/* Russian attacks from several directions */}
      <g stroke="#8a6a35" strokeWidth="2.4" fill="none">
        <path d="M212 330 C 246 340, 280 352, 322 366" markerEnd="url(#arrow-gold-lesnaya)" />
        <path d="M250 470 C 286 462, 306 456, 326 450" markerEnd="url(#arrow-gold-lesnaya)" />
        <path d="M566 540 C 566 512, 564 488, 562 470" markerEnd="url(#arrow-gold-lesnaya)" />
        <path d="M640 470 C 622 458, 612 448, 606 438" markerEnd="url(#arrow-gold-lesnaya)" />
      </g>
      <Unit x={100} y={330} color="#8a6a35" rows={2} cols={4} cell={8} gap={3} />
      <Unit x={180} y={486} color="#8a6a35" rows={2} cols={4} cell={8} gap={3} />
      <Label x={110} y={386} size={15} weight={600} fill="#8a6a35" spacing={1}>
        РУССКИЙ КОРВОЛАНТ
      </Label>
      <Label x={110} y={406} size={8.6} mono fill="#8a6a35">
        ПЁТР I · МЕНЬШИКОВ · ~17 ТЫС.
      </Label>

      {/* retreat along the road */}
      <path
        d="M596 384 C 630 380, 652 372, 670 364"
        fill="none"
        stroke="#7d2b31"
        strokeWidth="2.2"
        strokeDasharray="7 5"
      />
      <path
        d="M716 376 C 730 386, 744 396, 756 404"
        fill="none"
        stroke="#7d2b31"
        strokeWidth="2.2"
        strokeDasharray="7 5"
        markerEnd="url(#arrow-wine-lesnaya)"
      />
      <Label x={744} y={466} size={8.6} mono fill="#7d2b31">
        ОТХОД К ПРОПОЙСКУ
      </Label>

      <Label x={930} y={96} anchor="end" size={8.6} mono fill="#5c5a4e">
        28 СЕНТЯБРЯ / 9 ОКТЯБРЯ 1708
      </Label>

      <NorthArrow x={906} y={150} />
    </g>
  );
}

/* ---------------------------------------------------------------- Poltava */

function PoltavaMap() {
  const redoubts = Array.from({ length: 6 }).map((_, i) => ({
    x: 500,
    y: 240 + i * 40,
  }));

  return (
    <g>
      <Forest x={330} y={44} w={180} h={104} id="poltava" label="ЯКОВЕЦКИЙ ЛЕС" />
      <Forest x={56} y={470} w={210} h={104} id="poltava" label="БУДИЩЕНСКИЙ ЛЕС" />

      <Water
        d="M872 0 C 856 130, 880 250, 866 380 C 852 490, 876 560, 866 620"
        width={24}
        label={
          <>
            <Label x={840} y={62} anchor="end" size={9} mono fill="#4d6a64">
              р. ВОРСКЛА
            </Label>
            <path d="M846 66 L864 80" stroke="#6f8d85" strokeWidth="0.9" />
          </>
        }
      />

      <Town x={756} y={138} w={64} h={48} label="ПОЛТАВА" labelY={122} sub="ГАРНИЗОН ~4,2 ТЫС." />

      {/* fortified camp */}
      <g>
        <path
          d="M586 300 L742 300 L764 352 L744 410 L602 410 L566 352 Z"
          fill="#e0cfa6"
          stroke="#8a6a35"
          strokeWidth="1.8"
        />
        <path
          d="M586 300 L742 300 L764 352 L744 410 L602 410 L566 352 Z"
          fill="none"
          stroke="#8a6a35"
          strokeDasharray="6 4"
          strokeOpacity="0.6"
        />
        <Label x={666} y={346} anchor="middle" size={11.5} weight={600} spacing={0.5}>
          УКРЕПЛЁННЫЙ ЛАГЕРЬ
        </Label>
        <Label x={666} y={364} anchor="middle" size={8.3} mono fill="#5c5a4e">
          ~42 ТЫС. · 86 ОРУДИЙ
        </Label>
        <Unit x={602} y={378} color="#8a6a35" rows={2} cols={8} cell={7} gap={3} />
      </g>

      {/* redoubt line */}
      {redoubts.map((r, index) => (
        <g key={index}>
          <rect x={r.x} y={r.y} width="16" height="16" fill="#cdb98d" stroke="#3a3a30" strokeWidth="1.1" />
          <text
            x={r.x + 8}
            y={r.y + 11.5}
            textAnchor="middle"
            fontSize="7"
            fill="#3a3a30"
            fontFamily={MONO}
          >
            {index + 1}
          </text>
        </g>
      ))}
      <Label x={508} y={216} anchor="middle" size={8.6} mono fill="#3a3a30" spacing={1}>
        ЛИНИЯ РЕДУТОВ
      </Label>

      {/* perpendicular redoubts */}
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={516 + i * 32}
          y={462}
          width="16"
          height="16"
          fill={i < 2 ? '#cdb98d' : 'none'}
          stroke="#3a3a30"
          strokeWidth="1"
          strokeDasharray={i < 2 ? undefined : '3 3'}
        />
      ))}
      <Label x={560} y={500} anchor="middle" size={8.4} mono fill="#3a3a30">
        ЕЩЁ 4 РЕДУТА · 2 ДОСТРОЕНЫ
      </Label>

      {/* Swedish attack */}
      <g stroke="#7d2b31" strokeWidth="2.4" fill="none">
        <path d="M254 404 C 320 396, 402 384, 484 372" markerEnd="url(#arrow-wine-poltava)" />
        <path d="M262 436 C 340 436, 420 434, 484 430" markerEnd="url(#arrow-wine-poltava)" />
        <path d="M196 362 C 280 340, 380 318, 468 300" markerEnd="url(#arrow-wine-poltava)" />
      </g>
      <Unit x={140} y={386} color="#7d2b31" rows={3} cols={4} cell={8} gap={3} />
      <Unit x={214} y={430} color="#7d2b31" rows={3} cols={4} cell={8} gap={3} />
      <Label x={110} y={306} size={16} weight={600} fill="#7d2b31" spacing={1.6}>
        ШВЕДЫ
      </Label>
      <Label x={110} y={326} size={8.6} mono fill="#7d2b31">
        РЕНШИЛЬД · ~17 ТЫС.
      </Label>
      <Label x={110} y={342} size={8.6} mono fill="#7d2b31">
        4 ОРУДИЯ
      </Label>

      {/* Russian counter-attacks */}
      <g stroke="#8a6a35" strokeWidth="2" fill="none">
        <path d="M584 326 C 556 322, 534 318, 518 314" markerEnd="url(#arrow-gold-poltava)" />
        <path d="M588 372 C 560 374, 540 378, 522 382" markerEnd="url(#arrow-gold-poltava)" />
      </g>
      <Label x={846} y={566} anchor="end" size={8.6} mono fill="#5c5a4e">
        8 ИЮЛЯ 1709 · 4:00–11:00
      </Label>

      <NorthArrow x={906} y={196} />
    </g>
  );
}
