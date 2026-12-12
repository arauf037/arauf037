"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Scissors } from "lucide-react";
import Splash from "./Splash";

/**
 * A satin ribbon that behaves like cloth: a small rope simulation (Verlet) pinned at both screen edges,
 * so it sags under its own weight, breathes in a soft breeze and twists, with satin shading that follows the twist.
 * When `cut`, the middle link breaks and each half drops and swings from its edge.
 */
const N = 44;            // points along the ribbon
const H = 30;            // ribbon width (px)
const TOP = 90;          // ribbon's resting line inside the canvas (canvas starts TOP px above the anchor)
const CUT_AT = 600;      // ms after `cut` when the scissors close

type Pt = { x: number; y: number; px: number; py: number; pin: boolean };

export default function Ribbon({ cut, onCut, className = "" }: { cut: boolean; onCut: () => void; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const bow = useRef<HTMLDivElement>(null);
  const cutRef = useRef<number | null>(null);
  useEffect(() => { if (cut && cutRef.current === null) cutRef.current = performance.now(); }, [cut]);

  useEffect(() => {
    const c = canvas.current!, ctx = c.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    let W = 0, CH = 0, pts: Pt[] = [], rest = 0;

    const setup = () => {
      W = c.clientWidth; CH = c.clientHeight;
      c.width = W * dpr; c.height = CH * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const span = W + 24;                         // pinned just outside both edges
      rest = (span * 1.004) / (N - 1);             // a little slack → a natural sag
      pts = Array.from({ length: N }, (_, i) => {
        const x = -12 + (span * i) / (N - 1), y = TOP - 14;
        return { x, y, px: x, py: y, pin: i === 0 || i === N - 1 };
      });
      for (let k = 0; k < 200; k++) step(1 / 60, 0, false);   // settle into the sag before first paint
    };

    let broken = false;
    const step = (dt: number, t: number, wind: boolean) => {
      const g = broken ? 1500 : 160;
      for (let i = 0; i < N; i++) {
        const p = pts[i]; if (p.pin) continue;
        const vx = (p.x - p.px) * 0.985, vy = (p.y - p.py) * 0.985;
        // breeze: slow travelling swell along the ribbon
        const fy = wind ? Math.sin(t * 1.1 + i * 0.32) * 34 + Math.sin(t * 2.3 - i * 0.5) * 12 : 0;
        const fx = wind ? Math.sin(t * 0.7 + i * 0.2) * 14 : 0;
        p.px = p.x; p.py = p.y;
        p.x += vx + fx * dt * dt; p.y += vy + (g + fy) * dt * dt;
      }
      const mid = N / 2 - 1;
      for (let it = 0; it < (broken ? 14 : 30); it++) {
        for (let i = 0; i < N - 1; i++) {
          if (broken && i === mid) continue;          // the snipped link
          const a = pts[i], b = pts[i + 1];
          const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
          const diff = (d - rest) / d;
          const wa = a.pin ? 0 : b.pin ? 1 : 0.5, wb = b.pin ? 0 : a.pin ? 1 : 0.5;
          a.x += dx * diff * wa; a.y += dy * diff * wa;
          b.x -= dx * diff * wb; b.y -= dy * diff * wb;
        }
      }
    };

    const draw = (t: number, alpha: number) => {
      ctx.clearRect(0, 0, W, CH);
      ctx.globalAlpha = alpha;
      const mid = N / 2 - 1;
      // per-point twist (how much of the face we see) and normals
      const tw = pts.map((_, i) => Math.cos(Math.sin(t * 0.9 + i * 0.23) * 0.75 + Math.sin(t * 0.5 - i * 0.11) * 0.35));
      const nrm = pts.map((p, i) => {
        const a = pts[Math.max(0, i - 1)], b = pts[Math.min(N - 1, i + 1)];
        let dx = b.x - a.x, dy = b.y - a.y;
        if (broken && (i === mid || i === mid + 1)) { const q = i === mid ? pts[i - 1] : pts[i + 1]; dx = i === mid ? p.x - q.x : q.x - p.x; dy = i === mid ? p.y - q.y : q.y - p.y; }
        const d = Math.hypot(dx, dy) || 1; return { x: -dy / d, y: dx / d };
      });
      const half = (i: number) => (H / 2) * (0.45 + 0.55 * Math.abs(tw[i]));
      // soft shadow
      ctx.save(); ctx.filter = "blur(6px)"; ctx.fillStyle = "rgba(20,6,14,.35)";
      for (let i = 0; i < N - 1; i++) {
        if (broken && i === mid) continue;
        const a = pts[i], b = pts[i + 1];
        ctx.beginPath(); ctx.moveTo(a.x, a.y + 10 - half(i)); ctx.lineTo(b.x, b.y + 10 - half(i + 1)); ctx.lineTo(b.x, b.y + 10 + half(i + 1)); ctx.lineTo(a.x, a.y + 10 + half(i)); ctx.fill();
      }
      ctx.restore();
      for (let i = 0; i < N - 1; i++) {
        if (broken && i === mid) continue;
        const a = pts[i], b = pts[i + 1], na = nrm[i], nb = nrm[i + 1], ha = half(i), hb = half(i + 1);
        const face = (tw[i] + tw[i + 1]) / 2;     // >0 front (satin), <0 back (a touch darker)
        const lit = 0.55 + 0.45 * Math.abs(face);
        const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, nx = (na.x + nb.x) / 2, ny = (na.y + nb.y) / 2, hh = (ha + hb) / 2;
        const gr = ctx.createLinearGradient(mx - nx * hh, my - ny * hh, mx + nx * hh, my + ny * hh);
        const L = (l: number) => `hsl(342 ${face > 0 ? 52 : 46}% ${Math.round(l * lit)}%)`;
        gr.addColorStop(0, L(30)); gr.addColorStop(0.28, L(52)); gr.addColorStop(0.45, L(face > 0 ? 80 : 62));
        gr.addColorStop(0.6, L(50)); gr.addColorStop(1, L(24));
        ctx.fillStyle = gr;
        ctx.beginPath();
        ctx.moveTo(a.x - na.x * ha, a.y - na.y * ha); ctx.lineTo(b.x - nb.x * hb, b.y - nb.y * hb);
        ctx.lineTo(b.x + nb.x * hb, b.y + nb.y * hb); ctx.lineTo(a.x + na.x * ha, a.y + na.y * ha);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = 0.6; ctx.stroke();   // hide seams between segments
      }
      // gold selvedge along both edges
      ctx.strokeStyle = "rgba(233,200,147,.85)"; ctx.lineWidth = 1.3;
      for (const s of [-1, 1]) {
        ctx.beginPath();
        for (let i = 0; i < N; i++) {
          const p = pts[i], n = nrm[i], h = half(i) - 1.5;
          const x = p.x + s * n.x * h, y = p.y + s * n.y * h;
          if (i === 0 || (broken && i === mid + 1)) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      // the bow rides the middle of the ribbon until it's cut
      if (bow.current && !broken) {
        const m1 = pts[mid], m2 = pts[mid + 1];
        const ang = Math.atan2(m2.y - m1.y, m2.x - m1.x) * 57.3;
        bow.current.style.transform = `translate(${(m1.x + m2.x) / 2 - W / 2}px, ${(m1.y + m2.y) / 2 - TOP}px) rotate(${ang}deg)`;
      }
    };

    setup();
    const ro = new ResizeObserver(() => { if (!broken) setup(); }); ro.observe(c);
    let raf = 0, last = performance.now();
    const t0 = last;
    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30); last = now;
      const t = (now - t0) / 1000;
      const since = cutRef.current === null ? -1 : now - cutRef.current;
      if (since >= CUT_AT && !broken) {
        broken = true;
        // a little snap: the cut ends spring apart
        const mid = N / 2 - 1; pts[mid].px += 6; pts[mid + 1].px -= 6; pts[mid].py += 2; pts[mid + 1].py += 2;
      }
      if (!reduce || broken) { step(dt / 2, t, !broken); step(dt / 2, t, !broken); }
      const alpha = broken ? Math.max(0, 1 - (since - CUT_AT - 700) / 600) : 1;
      draw(reduce && !broken ? 0 : t, alpha);
      if (alpha > 0) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);

  return (
    <div className={`absolute h-0 ${className}`}>
      <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-x-0 h-[80vh] w-full" style={{ top: -TOP }} />
      <button type="button" onClick={onCut} aria-label="Cut the ribbon" className="absolute inset-x-0 -top-8 z-10 h-16" />
      {/* bow: follows the ribbon's middle, then drops when the ribbon is cut */}
      <div ref={bow} className="pointer-events-none absolute left-1/2 top-0 will-change-transform">
        <motion.svg viewBox="0 0 140 96" className="absolute left-0 top-0 w-[7.5rem] -translate-x-1/2 -translate-y-[42%] drop-shadow-[0_6px_8px_rgb(20_6_14/.55)]"
          animate={cut ? { y: [0, -14, 380], rotate: [0, -8, 55], opacity: [1, 1, 0] } : { scale: [1, 1.04, 1] }}
          transition={cut ? { duration: 1.2, delay: CUT_AT / 1000, times: [0, 0.15, 1], ease: "easeIn" } : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }}>
          <defs>
            <linearGradient id="satin" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#F0A5B8" /><stop offset=".35" stopColor="#C24D6E" /><stop offset=".7" stopColor="#8C2F4B" /><stop offset="1" stopColor="#6E1F38" />
            </linearGradient>
            <linearGradient id="satinTail" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#B13E5F" /><stop offset=".5" stopColor="#E6889F" /><stop offset="1" stopColor="#7A2440" />
            </linearGradient>
          </defs>
          {/* tails, with a soft wave so they read as cloth */}
          <motion.path d="M64 50C58 62 50 72 42 90L53 87 58 96C62 80 68 66 72 54z" fill="url(#satinTail)"
            animate={cut ? {} : { rotate: [0, 4, 0] }} style={{ originX: "64px", originY: "50px" }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} />
          <motion.path d="M76 50c6 12 14 22 22 40l-11-3-5 9c-4-16-10-30-14-42z" fill="url(#satinTail)"
            animate={cut ? {} : { rotate: [0, -4, 0] }} style={{ originX: "76px", originY: "50px" }} transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }} />
          {/* loops, with fold lines */}
          <path d="M70 46C55 47 20 64 10 46 2 30 22 8 44 20c12 7 20 16 26 26z" fill="url(#satin)" />
          <path d="M70 46c15 1 50 18 60 0 8-16-12-38-34-26-12 7-20 16-26 26z" fill="url(#satin)" />
          <path d="M18 40c14-2 32 1 50 6M122 40c-14-2-32 1-50 6M30 22c10 6 24 14 38 24M110 22c-10 6-24 14-38 24" stroke="#F7C6D2" strokeWidth="1.3" fill="none" opacity=".45" />
          <path d="M14 48c18 6 38 2 56-2M126 48c-18 6-38 2-56-2" stroke="#4A1F32" strokeWidth="1.2" fill="none" opacity=".35" />
          {/* knot */}
          <path d="M61 37c6-3 12-3 18 0 2 6 2 12 0 18-6 3-12 3-18 0-2-6-2-12 0-18z" fill="url(#satin)" />
          <path d="M64 40c4-1 8-1 12 0" stroke="#F7C6D2" strokeWidth="1.4" fill="none" opacity=".6" />
        </motion.svg>
      </div>
      {/* scissors glide along the ribbon and snip at the centre */}
      {cut && (
        <>
          <motion.span className="pointer-events-none absolute left-0 top-0 z-20 -mt-6 grid size-12 place-items-center rounded-full bg-ivory text-burgundy shadow-lg"
            initial={{ x: -60, opacity: 0, rotate: 0 }}
            animate={{ x: ["-60px", "calc(50vw - 24px)", "calc(50vw - 24px)", "calc(50vw - 24px)"], opacity: [0, 1, 1, 0], rotate: [0, 0, -28, 0], scale: [1, 1, 1.15, 0.8] }}
            transition={{ duration: 1, times: [0, 0.5, 0.62, 1], ease: "easeInOut" }}>
            <Scissors aria-hidden className="size-6" strokeWidth={1.8} />
          </motion.span>
          <motion.span className="absolute left-1/2 top-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: CUT_AT / 1000, duration: 0.01 }}>
            <Splash />
          </motion.span>
        </>
      )}
    </div>
  );
}
