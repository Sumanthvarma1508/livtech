import { useId } from "react";

/**
 * Hand-built "3D render" objects drawn as layered SVG (lighting, rim light,
 * specular highlights). They are resolution independent and weigh a few
 * hundred bytes each. To use real renders instead, pass `src` with a
 * transparent PNG/WebP and the same object keeps all its motion.
 */

export type ObjectKind =
  | "sphere"
  | "sphere-cream"
  | "sphere-ink"
  | "torus"
  | "capsule"
  | "cube"
  | "cone"
  | "coin"
  | "tile-code"
  | "tile-ai"
  | "cursor"
  | "sparkle"
  | "dome"
  | "cloud"
  | "gear"
  | "database"
  | "chip"
  | "phone"
  | "shield"
  | "tile-terminal";

const O = { light: "#FFD7AE", mid: "#F9821B", deep: "#C9520A", dark: "#7A2E04" };
const C = { light: "#FFFDF8", mid: "#F4EBDD", deep: "#D9C8AE", dark: "#A8916F" };
const K = { light: "#5A5249", mid: "#2A2520", deep: "#151310", dark: "#050404" };

function Sphere({ id, p }: { id: string; p: typeof O }) {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full overflow-visible">
      <defs>
        <radialGradient id={`${id}b`} cx="36%" cy="30%" r="75%">
          <stop offset="0%" stopColor={p.light} />
          <stop offset="38%" stopColor={p.mid} />
          <stop offset="78%" stopColor={p.deep} />
          <stop offset="100%" stopColor={p.dark} />
        </radialGradient>
        <radialGradient id={`${id}s`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}r`} cx="70%" cy="85%" r="45%">
          <stop offset="0%" stopColor={p.light} stopOpacity="0.55" />
          <stop offset="100%" stopColor={p.light} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="92" fill={`url(#${id}b)`} />
      <circle cx="100" cy="100" r="92" fill={`url(#${id}r)`} />
      <ellipse cx="70" cy="58" rx="30" ry="20" transform="rotate(-30 70 58)" fill={`url(#${id}s)`} />
    </svg>
  );
}

function Torus({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 240 180" className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id={`${id}t`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={O.light} />
          <stop offset="35%" stopColor={O.mid} />
          <stop offset="75%" stopColor={O.deep} />
          <stop offset="100%" stopColor={O.dark} />
        </linearGradient>
        <linearGradient id={`${id}i`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={O.dark} />
          <stop offset="100%" stopColor={O.mid} />
        </linearGradient>
        <radialGradient id={`${id}s`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        fillRule="evenodd"
        fill={`url(#${id}t)`}
        d="M120 14c62 0 112 34 112 76s-50 76-112 76S8 132 8 90 58 14 120 14Zm0 52c-27 0-46 11-46 24s19 24 46 24 46-11 46-24-19-24-46-24Z"
      />
      {/* inner wall of the hole */}
      <path d="M74 90c0-13 19-24 46-24s46 11 46 24c0-6-19-15-46-15s-46 9-46 15Z" fill={`url(#${id}i)`} opacity="0.85" />
      <ellipse cx="70" cy="40" rx="34" ry="10" transform="rotate(-14 70 40)" fill={`url(#${id}s)`} />
      <ellipse cx="190" cy="132" rx="16" ry="5" transform="rotate(-25 190 132)" fill={`url(#${id}s)`} opacity="0.45" />
    </svg>
  );
}

function Capsule({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 120 240" className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id={`${id}a`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={O.dark} />
          <stop offset="30%" stopColor={O.mid} />
          <stop offset="55%" stopColor={O.light} />
          <stop offset="100%" stopColor={O.deep} />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={C.dark} />
          <stop offset="30%" stopColor={C.mid} />
          <stop offset="55%" stopColor={C.light} />
          <stop offset="100%" stopColor={C.deep} />
        </linearGradient>
        <clipPath id={`${id}c`}>
          <rect x="8" y="8" width="104" height="224" rx="52" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        <rect x="0" y="0" width="120" height="122" fill={`url(#${id}a)`} />
        <rect x="0" y="120" width="120" height="120" fill={`url(#${id}b)`} />
        <ellipse cx="60" cy="121" rx="56" ry="5" fill={O.dark} opacity="0.35" />
      </g>
      <rect x="44" y="26" width="12" height="70" rx="6" fill="#fff" opacity="0.55" />
    </svg>
  );
}

function Cube({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 200 210" className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id={`${id}t`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={C.light} />
          <stop offset="100%" stopColor={C.mid} />
        </linearGradient>
        <linearGradient id={`${id}l`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={O.mid} />
          <stop offset="100%" stopColor={O.deep} />
        </linearGradient>
        <linearGradient id={`${id}r`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={O.deep} />
          <stop offset="100%" stopColor={O.dark} />
        </linearGradient>
      </defs>
      <g strokeLinejoin="round" strokeWidth="10">
        <path d="M100 12 188 58 100 104 12 58Z" fill={`url(#${id}t)`} stroke={C.mid} />
        <path d="M12 58 100 104V198L12 152Z" fill={`url(#${id}l)`} stroke={O.mid} />
        <path d="M188 58 100 104V198L188 152Z" fill={`url(#${id}r)`} stroke={O.deep} />
      </g>
      <path d="M40 62 100 30" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.6" />
    </svg>
  );
}

function Cone({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 200 220" className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={K.dark} />
          <stop offset="35%" stopColor={K.mid} />
          <stop offset="58%" stopColor={K.light} />
          <stop offset="100%" stopColor={K.deep} />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={K.dark} />
          <stop offset="50%" stopColor={K.mid} />
          <stop offset="100%" stopColor={K.dark} />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="186" rx="86" ry="24" fill={`url(#${id}b)`} />
      <path d="M100 8 14 186c0 13 39 24 86 24s86-11 86-24Z" fill={`url(#${id}c)`} />
      <path d="M100 18 92 150" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.22" />
    </svg>
  );
}

function Coin({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id={`${id}e`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={O.dark} />
          <stop offset="50%" stopColor={O.deep} />
          <stop offset="100%" stopColor={O.dark} />
        </linearGradient>
        <radialGradient id={`${id}f`} cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor={O.light} />
          <stop offset="55%" stopColor={O.mid} />
          <stop offset="100%" stopColor={O.deep} />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="116" rx="88" ry="66" fill={`url(#${id}e)`} />
      <ellipse cx="100" cy="96" rx="88" ry="66" fill={`url(#${id}f)`} />
      <ellipse cx="100" cy="96" rx="58" ry="42" fill="none" stroke={O.light} strokeWidth="6" opacity="0.6" />
      <ellipse cx="100" cy="96" rx="58" ry="42" fill="none" stroke={O.deep} strokeWidth="3" opacity="0.6" transform="translate(0 4)" />
    </svg>
  );
}

function Tile({ id, glyph }: { id: string; glyph: "code" | "ai" | "terminal" }) {
  return (
    <svg viewBox="0 0 200 210" className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id={`${id}f`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={K.light} />
          <stop offset="45%" stopColor={K.mid} />
          <stop offset="100%" stopColor={K.deep} />
        </linearGradient>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={O.light} />
          <stop offset="100%" stopColor={O.mid} />
        </linearGradient>
      </defs>
      <rect x="10" y="26" width="180" height="180" rx="46" fill={K.dark} />
      <rect x="10" y="10" width="180" height="180" rx="46" fill={`url(#${id}f)`} />
      <path d="M40 30h90" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.25" />
      {glyph === "terminal" ? (
        <g fill="none" stroke={`url(#${id}g)`} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round">
          <path d="M56 70l34 30-34 30" />
          <path d="M106 136h42" />
        </g>
      ) : glyph === "code" ? (
        <g fill="none" stroke={`url(#${id}g)`} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round">
          <path d="M74 66 42 100l32 34M126 66l32 34-32 34" />
          <path d="M110 56 90 144" />
        </g>
      ) : (
        <g fill={`url(#${id}g)`}>
          <path d="M100 40c6 34 26 54 60 60-34 6-54 26-60 60-6-34-26-54-60-60 34-6 54-26 60-60Z" />
        </g>
      )}
    </svg>
  );
}

function Cursor({ id }: { id: string }) {
  const d = "M30 18 168 82 108 102 146 166 118 182 80 118 40 160Z";
  return (
    <svg viewBox="0 0 200 210" className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id={`${id}f`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={C.light} />
          <stop offset="100%" stopColor={C.deep} />
        </linearGradient>
      </defs>
      <path d={d} transform="translate(10 14)" fill={O.deep} stroke={O.deep} strokeWidth="14" strokeLinejoin="round" />
      <path d={d} fill={`url(#${id}f)`} stroke={C.mid} strokeWidth="14" strokeLinejoin="round" />
      <path d="M44 36 120 72" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.9" />
    </svg>
  );
}

function Sparkle({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id={`${id}a`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={O.light} />
          <stop offset="50%" stopColor={O.mid} />
          <stop offset="100%" stopColor={O.dark} />
        </linearGradient>
      </defs>
      <path d="M100 6c9 52 33 79 94 94-61 15-85 42-94 94-9-52-33-79-94-94 61-15 85-42 94-94Z" fill={`url(#${id}a)`} />
      <path d="M100 30c4 30 14 46 36 58" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.55" fill="none" />
    </svg>
  );
}

function Dome({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 220 140" className="h-full w-full overflow-visible">
      <defs>
        <radialGradient id={`${id}d`} cx="38%" cy="25%" r="85%">
          <stop offset="0%" stopColor={C.light} />
          <stop offset="55%" stopColor={C.mid} />
          <stop offset="100%" stopColor={C.dark} />
        </radialGradient>
      </defs>
      <path d="M10 120a100 100 0 0 1 200 0c0 8-45 14-100 14S10 128 10 120Z" fill={`url(#${id}d)`} />
      <ellipse cx="72" cy="56" rx="22" ry="12" transform="rotate(-30 72 56)" fill="#fff" opacity="0.7" />
    </svg>
  );
}

/* ── Technology objects ───────────────────────────────────────────── */

const CLOUD =
  "M64 150C32 150 14 130 16 106 18 84 36 68 60 68 68 36 96 18 128 20c34 2 56 26 62 54 24 2 40 22 38 44-2 20-20 32-42 32Z";

function Cloud({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 240 172" className="h-full w-full overflow-visible">
      <defs>
        <radialGradient id={`${id}c`} cx="34%" cy="22%" r="85%">
          <stop offset="0%" stopColor={O.light} />
          <stop offset="42%" stopColor={O.mid} />
          <stop offset="100%" stopColor={O.deep} />
        </radialGradient>
        <radialGradient id={`${id}s`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d={CLOUD} transform="translate(0 14)" fill={O.dark} />
      <path d={CLOUD} fill={`url(#${id}c)`} />
      {/* soft creases where the puffs meet */}
      <path d="M60 68c10 4 18 12 22 24M190 74c-8 2-16 8-20 16" fill="none" stroke={O.dark} strokeOpacity="0.25" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="112" cy="44" rx="34" ry="14" transform="rotate(-12 112 44)" fill={`url(#${id}s)`} />
      <ellipse cx="46" cy="90" rx="14" ry="7" transform="rotate(-30 46 90)" fill={`url(#${id}s)`} opacity="0.7" />
    </svg>
  );
}

function gearPath(cx: number, cy: number, teeth: number, ro: number, ri: number, hole: number) {
  const pts: string[] = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step - Math.PI / 2;
    const seq: [number, number][] = [
      [a - step * 0.5, ri],
      [a - step * 0.22, ri],
      [a - step * 0.16, ro],
      [a + step * 0.16, ro],
      [a + step * 0.22, ri],
    ];
    for (const [ang, r] of seq) pts.push(`${(cx + r * Math.cos(ang)).toFixed(1)} ${(cy + r * Math.sin(ang)).toFixed(1)}`);
  }
  return `M${pts.join("L")}Z M${cx + hole} ${cy}a${hole} ${hole} 0 1 0 ${-2 * hole} 0a${hole} ${hole} 0 1 0 ${2 * hole} 0Z`;
}
const GEAR = gearPath(100, 100, 9, 92, 72, 30);

function Gear({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 210 214" className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={O.light} />
          <stop offset="45%" stopColor={O.mid} />
          <stop offset="100%" stopColor={O.deep} />
        </linearGradient>
      </defs>
      <path d={GEAR} fillRule="evenodd" transform="translate(6 12)" fill={O.dark} />
      <path d={GEAR} fillRule="evenodd" fill={`url(#${id}g)`} />
      <circle cx="100" cy="100" r="46" fill="none" stroke={O.dark} strokeOpacity="0.22" strokeWidth="6" />
      <path d="M44 60a70 70 0 0 1 50-34" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}

function Database({ id }: { id: string }) {
  const disks = [148, 98, 48];
  return (
    <svg viewBox="0 0 200 224" className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={K.dark} />
          <stop offset="35%" stopColor={K.mid} />
          <stop offset="62%" stopColor={K.light} />
          <stop offset="100%" stopColor={K.deep} />
        </linearGradient>
        <linearGradient id={`${id}t`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={C.light} />
          <stop offset="100%" stopColor={C.deep} />
        </linearGradient>
      </defs>
      {disks.map((y) => (
        <g key={y}>
          <path d={`M14 ${y}v34c0 14 38 26 86 26s86-12 86-26v-34Z`} fill={`url(#${id}b)`} />
          <ellipse cx="100" cy={y} rx="86" ry="26" fill={`url(#${id}t)`} />
          <ellipse cx="100" cy={y} rx="86" ry="26" fill="none" stroke={C.dark} strokeOpacity="0.5" strokeWidth="2" />
          <circle cx="150" cy={y + 40} r="5" fill={O.mid} />
          <circle cx="166" cy={y + 36} r="5" fill={O.light} opacity="0.8" />
        </g>
      ))}
      <ellipse cx="78" cy="42" rx="30" ry="7" fill="#fff" opacity="0.7" />
    </svg>
  );
}

function Chip({ id }: { id: string }) {
  const pins = [52, 82, 112, 142];
  return (
    <svg viewBox="0 0 210 214" className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id={`${id}f`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={K.light} />
          <stop offset="50%" stopColor={K.mid} />
          <stop offset="100%" stopColor={K.deep} />
        </linearGradient>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={O.light} />
          <stop offset="100%" stopColor={O.deep} />
        </linearGradient>
      </defs>
      <g fill={C.deep}>
        {pins.map((p) => (
          <g key={p}>
            <rect x={p - 6} y="4" width="12" height="26" rx="4" />
            <rect x={p - 6} y="174" width="12" height="26" rx="4" />
            <rect x="4" y={p - 6} width="26" height="12" rx="4" />
            <rect x="174" y={p - 6} width="26" height="12" rx="4" />
          </g>
        ))}
      </g>
      <rect x="24" y="34" width="156" height="156" rx="30" fill={K.dark} />
      <rect x="24" y="24" width="156" height="156" rx="30" fill={`url(#${id}f)`} />
      <rect x="62" y="62" width="80" height="80" rx="16" fill={`url(#${id}c)`} />
      <path d="M82 84h40M82 102h40M82 120h24" stroke={K.deep} strokeOpacity="0.45" strokeWidth="6" strokeLinecap="round" />
      <path d="M46 40h70" stroke="#fff" strokeOpacity="0.22" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

function Phone({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 130 230" className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={K.light} />
          <stop offset="100%" stopColor={K.deep} />
        </linearGradient>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={O.light} />
          <stop offset="55%" stopColor={O.mid} />
          <stop offset="100%" stopColor={O.deep} />
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="110" height="212" rx="26" fill={K.dark} />
      <rect x="6" y="4" width="110" height="212" rx="26" fill={`url(#${id}b)`} />
      <rect x="14" y="14" width="94" height="192" rx="19" fill={`url(#${id}s)`} />
      <rect x="44" y="20" width="34" height="9" rx="4.5" fill={K.deep} />
      <rect x="26" y="48" width="44" height="8" rx="4" fill={C.light} opacity="0.95" />
      <rect x="26" y="64" width="64" height="8" rx="4" fill={C.light} opacity="0.6" />
      <rect x="26" y="90" width="70" height="52" rx="12" fill={C.light} opacity="0.9" />
      <rect x="26" y="152" width="32" height="32" rx="10" fill={K.deep} opacity="0.85" />
      <rect x="64" y="152" width="32" height="32" rx="10" fill={C.light} opacity="0.6" />
      <path d="M20 30v60" stroke="#fff" strokeOpacity="0.35" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

const SHIELD = "M100 8 182 38v62c0 54-36 90-82 108C54 190 18 154 18 100V38Z";

function Shield({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 200 226" className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={O.light} />
          <stop offset="45%" stopColor={O.mid} />
          <stop offset="100%" stopColor={O.deep} />
        </linearGradient>
      </defs>
      <path d={SHIELD} transform="translate(4 12)" fill={O.dark} />
      <path d={SHIELD} fill={`url(#${id}s)`} />
      <path d="M100 28 164 52v48c0 42-27 70-64 86" fill="none" stroke="#fff" strokeOpacity="0.28" strokeWidth="6" strokeLinecap="round" />
      {/* padlock */}
      <path d="M78 98V84a22 22 0 0 1 44 0v14" fill="none" stroke={C.light} strokeWidth="11" strokeLinecap="round" />
      <rect x="66" y="96" width="68" height="54" rx="12" fill={C.light} />
      <circle cx="100" cy="118" r="8" fill={O.deep} />
      <rect x="96" y="120" width="8" height="16" rx="4" fill={O.deep} />
    </svg>
  );
}

export function Object3D({ kind, src, alt = "" }: { kind: ObjectKind; src?: string; alt?: string }) {
  const id = useId().replace(/:/g, "");
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} className="h-full w-full object-contain" draggable={false} />;
  }
  switch (kind) {
    case "sphere":
      return <Sphere id={id} p={O} />;
    case "sphere-cream":
      return <Sphere id={id} p={C} />;
    case "sphere-ink":
      return <Sphere id={id} p={K} />;
    case "torus":
      return <Torus id={id} />;
    case "capsule":
      return <Capsule id={id} />;
    case "cube":
      return <Cube id={id} />;
    case "cone":
      return <Cone id={id} />;
    case "coin":
      return <Coin id={id} />;
    case "tile-code":
      return <Tile id={id} glyph="code" />;
    case "tile-ai":
      return <Tile id={id} glyph="ai" />;
    case "cursor":
      return <Cursor id={id} />;
    case "sparkle":
      return <Sparkle id={id} />;
    case "dome":
      return <Dome id={id} />;
    case "cloud":
      return <Cloud id={id} />;
    case "gear":
      return <Gear id={id} />;
    case "database":
      return <Database id={id} />;
    case "chip":
      return <Chip id={id} />;
    case "phone":
      return <Phone id={id} />;
    case "shield":
      return <Shield id={id} />;
    case "tile-terminal":
      return <Tile id={id} glyph="terminal" />;
  }
}
