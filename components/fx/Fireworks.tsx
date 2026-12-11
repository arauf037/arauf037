"use client";
import { useEffect, useRef } from "react";

/**
 * Gentle fireworks on a transparent canvas: soft gold, rose and ivory bursts,
 * every third one shaped like a heart. Pauses when the app is in the background.
 */
const COLORS = ["#F3D9A4", "#E9C893", "#F3C6CF", "#F7A8B8", "#FFF5F0", "#D99AA8"];
type Rocket = { x: number; y: number; vx: number; vy: number; ty: number; color: string };
type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number; color: string; size: number };

export default function Fireworks({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = ref.current!, ctx = c.getContext("2d")!;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    let w = 0, h = 0;
    const resize = () => { w = c.clientWidth; h = c.clientHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(c);

    const rockets: Rocket[] = [], sparks: Spark[] = [];
    let count = 0;
    const pick = () => COLORS[Math.floor(Math.random() * COLORS.length)];
    const launch = () => {
      const ty = h * (0.14 + Math.random() * 0.3);
      const G = 320, y = h + 8;
      rockets.push({ x: w * (0.18 + Math.random() * 0.64), y, vx: (Math.random() - 0.5) * 40, vy: -Math.sqrt(2 * G * (y - ty)), ty, color: pick() });
    };
    const burst = (r: Rocket) => {
      const heart = ++count % 3 === 0;
      const n = heart ? 56 : 46, base = Math.min(w, 420) / 420;
      const c2 = pick();
      for (let i = 0; i < n; i++) {
        const t = (i / n) * Math.PI * 2;
        let vx: number, vy: number;
        if (heart) {
          vx = 16 * Math.sin(t) ** 3; vy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          vx *= 6.2 * base; vy *= 6.2 * base;
        } else {
          const s = (70 + Math.random() * 90) * base; vx = Math.cos(t) * s; vy = Math.sin(t) * s;
        }
        const max = 1.5 + Math.random() * 0.8;
        sparks.push({ x: r.x, y: r.y, vx, vy, life: max, max, color: i % 3 ? r.color : c2, size: 1.4 + Math.random() * 1.2 });
      }
    };

    let raf = 0, last = performance.now(), next = 0, t0 = last;
    const startQueue = [0, 450, 1000];
    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      if (startQueue.length && now - t0 >= startQueue[0]) { startQueue.shift(); launch(); next = now + 1800; }
      else if (!startQueue.length && now >= next) { launch(); next = now + 1500 + Math.random() * 1400; }

      // fade the previous frame (keeps soft trails, background stays transparent)
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.22)"; ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.vy += 320 * dt; r.x += r.vx * dt; r.y += r.vy * dt;
        ctx.fillStyle = r.color; ctx.beginPath(); ctx.arc(r.x, r.y, 1.8, 0, 7); ctx.fill();
        if (Math.random() < 0.6) sparks.push({ x: r.x, y: r.y + 3, vx: (Math.random() - 0.5) * 18, vy: 20 + Math.random() * 20, life: 0.45, max: 0.45, color: "#E9C893", size: 1 });
        if (r.vy >= -12 || r.y <= r.ty) { burst(r); rockets.splice(i, 1); }
      }
      const drag = Math.exp(-1.6 * dt);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life -= dt; if (s.life <= 0) { sparks.splice(i, 1); continue; }
        s.vx *= drag; s.vy = s.vy * drag + 55 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
        const a = s.life / s.max;
        ctx.globalAlpha = a * (0.75 + Math.random() * 0.25);
        ctx.fillStyle = s.color; ctx.beginPath(); ctx.arc(s.x, s.y, s.size * (0.6 + a * 0.6), 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    raf = requestAnimationFrame(frame);
    document.addEventListener("visibilitychange", onVis);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); document.removeEventListener("visibilitychange", onVis); };
  }, []);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 size-full ${className}`} />;
}
