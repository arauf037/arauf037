"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";

/**
 * Slow, quiet background motion: rose petals and gold dust on light screens,
 * fireflies and rising hearts on dark ones, and a little burst of hearts where you tap.
 * Transform/opacity-only CSS animations (cheap on phones); hidden for "reduce motion".
 */

const HEART = "M12 21s-7.5-4.6-10-9.3C.4 8.3 2.3 4.5 6 4.5c2.2 0 3.6 1.2 6 3.6 2.4-2.4 3.8-3.6 6-3.6 3.7 0 5.6 3.8 4 7.2C19.5 16.4 12 21 12 21z";
const PETAL = "M12 0C20 6 21 17 12 24 3 17 4 6 12 0z";

type P = Record<string, number>;
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const make = (n: number, f: (i: number) => P) => Array.from({ length: n }, (_, i) => f(i));
const v = (o: P): CSSProperties => Object.fromEntries(Object.entries(o).map(([k, x]) => [`--${k}`, k === "x" ? `${x}%` : x])) as CSSProperties;

function makeField() {
  return {
    petals: make(11, (i) => ({ x: (i / 11) * 100 + rnd(-4, 4), d: rnd(16, 26), delay: -rnd(0, 26), s: rnd(0.55, 1.05), dx: rnd(-18, 18), rot: rnd(200, 520), sw: rnd(3.5, 6), hue: Math.floor(rnd(0, 3)) })),
    dust: make(16, () => ({ x: rnd(0, 100), d: rnd(14, 24), delay: -rnd(0, 24), s: rnd(1.5, 3.5), tw: rnd(2.5, 5) })),
    flies: make(12, () => ({ x: rnd(4, 96), y: rnd(8, 92), d: rnd(9, 16), delay: -rnd(0, 16), s: rnd(3, 6), tx: rnd(-40, 40), ty: rnd(-50, 30), tw: rnd(2.5, 5) })),
    hearts: make(6, (i) => ({ x: (i / 6) * 100 + rnd(2, 12), d: rnd(18, 28), delay: -rnd(0, 28), s: rnd(0.5, 0.9), sw: rnd(4, 7) })),
  };
}

const PETAL_FILL = ["url(#amb-petal-a)", "url(#amb-petal-b)", "url(#amb-petal-c)"];

export default function Ambient({ dark }: { dark: boolean }) {
  // random layout made after mount, so server and client HTML match
  const [f, setF] = useState<ReturnType<typeof makeField> | null>(null);
  useEffect(() => setF(makeField()), []);
  const [bursts, setBursts] = useState<{ id: number; x: number; y: number }[]>([]);
  const down = useRef<{ x: number; y: number } | null>(null);
  const id = useRef(0);

  // tap anywhere (not a swipe or scroll) → a small burst of hearts and sparkles
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onDown = (e: PointerEvent) => { down.current = { x: e.clientX, y: e.clientY }; };
    const onUp = (e: PointerEvent) => {
      const d = down.current; down.current = null;
      if (!d || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 10) return;
      const b = { id: ++id.current, x: e.clientX, y: e.clientY };
      setBursts((s) => [...s.slice(-4), b]);
      setTimeout(() => setBursts((s) => s.filter((x) => x.id !== b.id)), 1300);
      try { navigator.vibrate?.(6); } catch {}
    };
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    return () => { window.removeEventListener("pointerdown", onDown); window.removeEventListener("pointerup", onUp); };
  }, []);

  if (!f) return null;
  return (
    <div aria-hidden className="ambient pointer-events-none absolute inset-0 z-20 overflow-hidden">
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="amb-petal-a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F3C6CF" /><stop offset="1" stopColor="#C9879B" /></linearGradient>
          <linearGradient id="amb-petal-b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F8DCD9" /><stop offset="1" stopColor="#D99AA8" /></linearGradient>
          <linearGradient id="amb-petal-c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E9A9B6" /><stop offset="1" stopColor="#A45A72" /></linearGradient>
        </defs>
      </svg>

      {/* light screens: falling petals + rising gold dust */}
      <div className={`absolute inset-0 transition-opacity duration-1000 ${dark ? "opacity-0" : "opacity-100"}`}>
        {f.petals.map((p, i) => (
          <span key={i} className="amb-fall" style={v(p)}>
            <span className="amb-sway"><svg viewBox="0 0 24 24" className="amb-petal"><path d={PETAL} fill={PETAL_FILL[p.hue]} /></svg></span>
          </span>
        ))}
        {f.dust.map((p, i) => <span key={i} className="amb-rise" style={v(p)}><span className="amb-dust" /></span>)}
      </div>

      {/* dark screens: fireflies + rising hearts */}
      <div className={`absolute inset-0 transition-opacity duration-1000 ${dark ? "opacity-100" : "opacity-0"}`}>
        {f.flies.map((p, i) => <span key={i} className="amb-fly" style={v(p)}><span className="amb-glow" /></span>)}
        {f.hearts.map((p, i) => (
          <span key={i} className="amb-up" style={v(p)}>
            <span className="amb-sway"><svg viewBox="0 0 24 24" className="amb-heart"><path d={HEART} /></svg></span>
          </span>
        ))}
      </div>

      {/* tap bursts */}
      {bursts.map((b) => (
        <span key={b.id} className="absolute" style={{ left: b.x, top: b.y }}>
          {Array.from({ length: 8 }, (_, k) => (
            <span key={k} className={k % 2 ? "amb-spark" : "amb-pop"} style={{ "--a": `${k * 45 + 12}deg`, "--r": `${k % 2 ? 34 : 48}px` } as CSSProperties}>
              {k % 2 ? null : <svg viewBox="0 0 24 24"><path d={HEART} /></svg>}
            </span>
          ))}
        </span>
      ))}
    </div>
  );
}
