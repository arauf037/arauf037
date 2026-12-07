import { useId } from "react";

/** Champagne-gold crescent with soft 3D shading: lit outer edge, shaded inner edge, specular highlight. */
export function Moon({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg aria-hidden viewBox="0 0 120 120" className={className} style={{ filter: "drop-shadow(0 0 14px rgb(217 182 140 / 0.32)) drop-shadow(0 6px 8px rgb(20 6 14 / 0.45))" }}>
      <defs>
        <radialGradient id={`b${id}`} cx="30%" cy="26%" r="85%">
          <stop offset="0" stopColor="#F6E7CF" />
          <stop offset="0.45" stopColor="#D9B68C" />
          <stop offset="1" stopColor="#9C7A52" />
        </radialGradient>
        {/* shading that darkens toward the carved-out edge, giving the crescent depth */}
        <radialGradient id={`s${id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0.8" stopColor="#4A1F32" stopOpacity="0" />
          <stop offset="1" stopColor="#4A1F32" stopOpacity="0.55" />
        </radialGradient>
        <linearGradient id={`h${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF5F0" stopOpacity="0.85" />
          <stop offset="0.5" stopColor="#FFF5F0" stopOpacity="0" />
        </linearGradient>
        <mask id={`m${id}`}>
          <rect width="120" height="120" fill="#000" />
          <circle cx="58" cy="60" r="44" fill="#fff" />
          <circle cx="76" cy="50" r="38" fill="#000" />
        </mask>
      </defs>
      <g mask={`url(#m${id})`}>
        <rect width="120" height="120" fill={`url(#b${id})`} />
        <circle cx="76" cy="50" r="46" fill={`url(#s${id})`} />
      </g>
      {/* specular rim along the lit outer edge */}
      <path d="M22 44 A44 44 0 0 1 52 17" fill="none" stroke={`url(#h${id})`} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** Four-point sparkle star. */
export function Star({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg aria-hidden viewBox="-1 -1 2 2" className={className} style={style}>
      <path d="M0 -1 Q0.1 -0.1 1 0 Q0.1 0.1 0 1 Q-0.1 0.1 -1 0 Q-0.1 -0.1 0 -1Z" fill="#D9B68C" />
    </svg>
  );
}

/** Miniature dusty-rose suitcase with champagne-gold handle, straps, latches and corner caps. */
export function Suitcase({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 80 92" className={className}>
      <path d="M30 20 V13 a5 5 0 0 1 5-5 h10 a5 5 0 0 1 5 5 V20" fill="none" stroke="#D9B68C" strokeWidth="3.6" strokeLinecap="round" />
      <rect x="8" y="20" width="64" height="56" rx="10" fill="#C9879B" />
      <path d="M52 20 H62 a10 10 0 0 1 10 10 V66 a10 10 0 0 1-10 10 H52 Z" fill="#793D55" opacity="0.2" />
      <path d="M13 31 a8 8 0 0 1 8-8 H40" fill="none" stroke="#FFF5F0" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />
      <path d="M26 20 V76 M54 20 V76" stroke="#D9B68C" strokeWidth="2.6" opacity="0.95" />
      <rect x="36" y="30" width="8" height="7" rx="2" fill="#D9B68C" />
      <rect x="39" y="32.5" width="2" height="2" rx="1" fill="#793D55" opacity="0.6" />
      <path d="M8 66 v-2 a0 0 0 0 1 0 0 H20 V76 H18 a10 10 0 0 1-10-10Z" fill="#D9B68C" />
      <path d="M72 66 v-2 H60 V76 H62 a10 10 0 0 0 10-10Z" fill="#D9B68C" />
      <circle cx="22" cy="81" r="4" fill="#793D55" />
      <circle cx="58" cy="81" r="4" fill="#793D55" />
      <circle cx="22" cy="81" r="1.4" fill="#D9B68C" />
      <circle cx="58" cy="81" r="1.4" fill="#D9B68C" />
    </svg>
  );
}

/** Miniature dusty-rose airplane (top view) with champagne-gold stripe, cockpit and wing tips. Points up. */
export function Airplane({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 64 64" className={className}>
      <path d="M27 24 L5 40 V45 L27 38 Z M37 24 L59 40 V45 L37 38 Z" fill="#C9879B" />
      <path d="M27 50 L17 57 V59 L27 55 Z M37 50 L47 57 V59 L37 55 Z" fill="#C9879B" />
      <path d="M32 3 C35.5 3 37 9 37 16 V45 C37 51 35.5 57 32 61 C28.5 57 27 51 27 45 V16 C27 9 28.5 3 32 3Z" fill="#C9879B" />
      <path d="M32 3 C35.5 3 37 9 37 16 H32Z" fill="#793D55" opacity="0.18" />
      <rect x="27" y="29" width="10" height="2.4" fill="#D9B68C" />
      <ellipse cx="32" cy="11" rx="2.4" ry="3.4" fill="#D9B68C" />
      <path d="M5 40 V45 L9 43.6 V38.6Z M59 40 V45 L55 43.6 V38.6Z" fill="#D9B68C" />
    </svg>
  );
}
