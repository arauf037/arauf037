import { useId } from "react";

/* All decorative: aria-hidden, inline SVG, no image downloads. */

const fadeStyle = (opacity: number, fade?: string): React.CSSProperties => ({
  position: "absolute", inset: 0, width: "100%", height: "100%", opacity, pointerEvents: "none",
  ...(fade ? { WebkitMaskImage: fade, maskImage: fade } : {}),
});

/** Eight-point star lattice in champagne gold, for velvet surfaces. */
export function GoldLattice({ opacity = 0.08, fade = "linear-gradient(#000 0%, rgb(0 0 0 / .5) 55%, transparent 92%)" }: { opacity?: number; fade?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg aria-hidden style={fadeStyle(opacity, fade)}>
      <defs>
        <pattern id={`k${id}`} width="48" height="48" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#D9B68C" strokeWidth=".8">
            <rect x="14" y="14" width="20" height="20" />
            <rect x="14" y="14" width="20" height="20" transform="rotate(45 24 24)" />
            <circle cx="24" cy="24" r="3.4" />
            <path d="M24 0V9.9M24 38.1V48M0 24H9.9M38.1 24H48" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#k${id})`} />
    </svg>
  );
}

/** Rose petals and gold seeds: a whisper of wallpaper for linen surfaces. */
export function FloralLattice({ opacity = 0.13, fade = "linear-gradient(#000 0%, rgb(0 0 0 / .35) 40%, transparent 75%)" }: { opacity?: number; fade?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg aria-hidden style={fadeStyle(opacity, fade)}>
      <defs>
        <pattern id={`f${id}`} width="40" height="40" patternUnits="userSpaceOnUse">
          <g fill="#C9879B">
            <ellipse cx="20" cy="16.4" rx="1.8" ry="3.2" /><ellipse cx="20" cy="23.6" rx="1.8" ry="3.2" />
            <ellipse cx="16.4" cy="20" rx="3.2" ry="1.8" /><ellipse cx="23.6" cy="20" rx="3.2" ry="1.8" />
          </g>
          <circle cx="20" cy="20" r="1.3" fill="#D9B68C" />
          <g fill="#D9B68C"><circle cx="0" cy="0" r="1.1" /><circle cx="40" cy="0" r="1.1" /><circle cx="0" cy="40" r="1.1" /><circle cx="40" cy="40" r="1.1" /></g>
          <path d="M0 0L13 13M40 0L27 13M0 40L13 27M40 40L27 27" stroke="#C9879B" strokeWidth=".5" fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#f${id})`} />
    </svg>
  );
}

/** Two interlocked wedding rings, one with a small stone. */
export function RingsIcon({ className = "", color = "#D9B68C", stroke = 1.4, gem = true }: { className?: string; color?: string; stroke?: number; gem?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 40 22" className={className}>
      <circle cx="15" cy="12" r="7" fill="none" stroke={color} strokeWidth={stroke} />
      <circle cx="25" cy="12" r="7" fill="none" stroke={color} strokeWidth={stroke} />
      {gem && <path d="M25 1.4l1.8 1.8-1.8 1.8-1.8-1.8Z" fill={color} />}
    </svg>
  );
}

/** Hairline — rings — hairline. The divider under every heading. */
export function RingsDivider({ color = "#D9B68C", line = 30 }: { color?: string; line?: number }) {
  return (
    <div aria-hidden className="flex items-center justify-center gap-2">
      <span style={{ width: line, height: 1, background: `linear-gradient(90deg, transparent, ${color})` }} />
      <RingsIcon className="h-[19px] w-[34px]" color={color} />
      <span style={{ width: line, height: 1, background: `linear-gradient(90deg, ${color}, transparent)` }} />
    </div>
  );
}

const LEAF = "M0 0 C3 -4.5 9 -4.5 12 0 C9 4.5 3 4.5 0 0Z";
const LEAVES: [number, number, number][] = [[12, 46, -100], [17, 41, -5], [25, 32, -112], [31, 26, -12], [39, 17, -118], [43, 13, -20]];
/** Fine gold botanical sprig, for corners and frames. */
export function Sprig({ className = "", color = "#D9B68C", style }: { className?: string; color?: string; style?: React.CSSProperties }) {
  return (
    <svg aria-hidden viewBox="0 0 60 60" className={`pointer-events-none ${className}`} style={style}>
      <path d="M4 57 C14 45 26 31 51 6" fill="none" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
      <g fill={color}>
        {LEAVES.map(([x, y, a], i) => <path key={i} d={LEAF} transform={`translate(${x} ${y}) rotate(${a})`} />)}
        <circle cx="52" cy="5" r="1.8" /><circle cx="47" cy="4" r="1.1" />
      </g>
    </svg>
  );
}

/** Champagne-gold crescent with 3D shading (lit rim, shaded inner edge). */
export function Moon({ className = "", shade = "#4A1F32" }: { className?: string; shade?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg aria-hidden viewBox="0 0 120 120" className={className} style={{ filter: "drop-shadow(0 0 16px rgb(217 182 140 / .4)) drop-shadow(0 6px 8px rgb(20 6 14 / .45))" }}>
      <defs>
        <radialGradient id={`b${id}`} cx="30%" cy="26%" r="85%"><stop offset="0" stopColor="#F6E7CF" /><stop offset=".45" stopColor="#D9B68C" /><stop offset="1" stopColor="#9C7A52" /></radialGradient>
        <radialGradient id={`s${id}`} cx="50%" cy="50%" r="50%"><stop offset=".8" stopColor={shade} stopOpacity="0" /><stop offset="1" stopColor={shade} stopOpacity=".55" /></radialGradient>
        <linearGradient id={`h${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF5F0" stopOpacity=".85" /><stop offset=".5" stopColor="#FFF5F0" stopOpacity="0" /></linearGradient>
        <mask id={`m${id}`}><rect width="120" height="120" fill="#000" /><circle cx="58" cy="60" r="44" fill="#fff" /><circle cx="76" cy="50" r="38" fill="#000" /></mask>
      </defs>
      <g mask={`url(#m${id})`}><rect width="120" height="120" fill={`url(#b${id})`} /><circle cx="76" cy="50" r="46" fill={`url(#s${id})`} /></g>
      <path d="M22 44 A44 44 0 0 1 52 17" fill="none" stroke={`url(#h${id})`} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function Star({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg aria-hidden viewBox="-1 -1 2 2" className={className} style={style}>
      <path d="M0 -1 Q0.1 -0.1 1 0 Q0.1 0.1 0 1 Q-0.1 0.1 -1 0 Q-0.1 -0.1 0 -1Z" fill="#D9B68C" />
    </svg>
  );
}

/** A few hand-placed stars. Positions are % of the parent. */
export function StarField({ stars, twinkle = true }: { stars: { top: string; left: string; size: number; delay?: string; o?: number }[]; twinkle?: boolean }) {
  return (
    <>
      {stars.map((s, i) => (
        <Star key={i} className={`pointer-events-none absolute ${twinkle ? "twinkle" : ""}`}
          style={{ top: s.top, left: s.left, width: s.size, height: s.size, opacity: s.o ?? 1, animationDelay: s.delay }} />
      ))}
    </>
  );
}

/** Plum wax seal pressed with the rings. */
export function WaxSeal({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`grid place-items-center ${className}`}
      style={{ borderRadius: "47% 53% 50% 50%", background: "radial-gradient(circle at 34% 28%, #B0647F, #793D55 52%, #4A1F32)", boxShadow: "0 6px 12px -4px rgb(20 6 14 / .7), inset 0 0 0 4px rgb(74 31 50 / .35), inset 0 -2px 4px rgb(20 6 14 / .4)" }}>
      <div className="grid size-[68%] place-items-center rounded-full" style={{ boxShadow: "inset 0 0 0 1px rgb(217 182 140 / .55)" }}>
        <RingsIcon className="w-[64%]" stroke={1.8} gem={false} />
      </div>
    </div>
  );
}

/** The Kaaba, drawn simply and respectfully: black cube, gold band and door, soft light beneath. */
export function Kaaba({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg aria-hidden viewBox="0 0 120 112" className={className} style={{ filter: "drop-shadow(0 14px 14px rgb(10 3 7 / .6))" }}>
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#B38E62" /><stop offset=".35" stopColor="#F6E7CF" /><stop offset=".6" stopColor="#D9B68C" /><stop offset="1" stopColor="#9C7A52" /></linearGradient>
        <radialGradient id={`l${id}`} cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#D9B68C" stopOpacity=".45" /><stop offset="1" stopColor="#D9B68C" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="60" cy="100" rx="56" ry="10" fill={`url(#l${id})`} />
      <polygon points="60,14 104,30 60,46 16,30" fill="#2A1320" />
      <polygon points="16,30 60,46 60,100 16,84" fill="#1E0C16" />
      <polygon points="60,46 104,30 104,84 60,100" fill="#140810" />
      <polygon points="16,40 60,56 60,63 16,47" fill={`url(#g${id})`} />
      <polygon points="60,56 104,40 104,47 60,63" fill={`url(#g${id})`} opacity=".85" />
      <path d="M16 43.5L60 59.5M60 59.5L104 43.5" stroke="#4A1F32" strokeWidth=".5" opacity=".6" />
      <polygon points="72,66 84,61.6 84,84 72,88.4" fill={`url(#g${id})`} opacity=".9" />
      <polygon points="74,68.5 82,65.6 82,82.6 74,85.5" fill="#140810" opacity=".55" />
      <path d="M16 30L60 46L104 30" fill="none" stroke="#D9B68C" strokeWidth=".7" opacity=".55" />
      <path d="M60 46V100" stroke="#D9B68C" strokeWidth=".5" opacity=".35" />
    </svg>
  );
}

/** Placeholder photo icon. */
export function PhotoGlyph({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.2">
      <rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="10" r="1.6" /><path d="M21 16l-5-5-9 8" />
    </svg>
  );
}
