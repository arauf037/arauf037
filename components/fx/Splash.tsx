"use client";
import { motion } from "framer-motion";

/** A one-shot light splash: a soft flash, two expanding rings and sparks flying out. Centre it on the point that "opens". */
export default function Splash({ className = "", colors = ["#F3D9A4", "#F7A8B8", "#FFF5F0"] }: { className?: string; colors?: string[] }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute size-0 ${className}`}>
      <motion.span className="absolute -left-20 -top-20 size-40 rounded-full"
        style={{ background: `radial-gradient(circle, ${colors[2]}cc 0%, ${colors[1]}66 35%, transparent 70%)` }}
        initial={{ scale: 0.2, opacity: 0.9 }} animate={{ scale: 2.6, opacity: 0 }} transition={{ duration: 1.1, ease: "easeOut" }} />
      {[0, 0.12].map((d, k) => (
        <motion.span key={k} className="absolute -left-10 -top-10 size-20 rounded-full border-2"
          style={{ borderColor: colors[k] }}
          initial={{ scale: 0.1, opacity: 1 }} animate={{ scale: 4.2, opacity: 0 }} transition={{ duration: 1, delay: d, ease: [0.2, 0.7, 0.3, 1] }} />
      ))}
      {Array.from({ length: 18 }, (_, i) => {
        const a = (i / 18) * Math.PI * 2, r = 70 + (i % 3) * 28;
        return (
          <motion.span key={i} className="absolute -left-1 -top-1 size-2 rounded-full"
            style={{ background: colors[i % 3], boxShadow: `0 0 8px 2px ${colors[i % 3]}aa` }}
            initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
            animate={{ x: Math.cos(a) * r, y: Math.sin(a) * r + 18, scale: 0.3, opacity: 0 }}
            transition={{ duration: 1 + (i % 4) * 0.12, ease: [0.15, 0.8, 0.3, 1] }} />
        );
      })}
    </div>
  );
}
