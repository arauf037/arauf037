"use client";
import { motion } from "framer-motion";
import Splash from "./Splash";

/** A small gold heart-shaped padlock. `state`: idle (gently glowing), wrong (shakes), open (shackle lifts, light splash). */
export default function HeartLock({ state, className = "" }: { state: "idle" | "wrong" | "open"; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <span aria-hidden className="lock-glow absolute inset-[-30%] rounded-full" />
      <motion.svg viewBox="0 0 80 96" className="relative size-full overflow-visible drop-shadow-[0_8px_14px_rgb(20_6_14/.6)]"
        animate={state === "wrong" ? { x: [0, -9, 9, -7, 7, -3, 0], rotate: [0, -6, 6, -4, 4, 0, 0] } : state === "open" ? { scale: [1, 1.12, 1], y: [0, -4, 0] } : { rotate: [0, -3, 3, 0] }}
        transition={state === "idle" ? { duration: 4, repeat: Infinity, ease: "easeInOut" } : { duration: 0.6, ease: "easeOut" }}>
        <defs>
          <linearGradient id="lockGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F6E2B8" /><stop offset=".45" stopColor="#D9B68C" /><stop offset=".75" stopColor="#B08A57" /><stop offset="1" stopColor="#8C6A45" />
          </linearGradient>
        </defs>
        {/* shackle */}
        <motion.path d="M24 44V28a16 16 0 0 1 32 0v16" fill="none" stroke="url(#lockGold)" strokeWidth="7" strokeLinecap="round"
          style={{ originX: "56px", originY: "44px" }}
          animate={state === "open" ? { y: -12, rotate: 28 } : { y: 0, rotate: 0 }} transition={{ type: "spring", stiffness: 260, damping: 14 }} />
        {/* heart body */}
        <path d="M40 92C26 82 6 70 6 52c0-10 8-18 18-18 7 0 12 4 16 9 4-5 9-9 16-9 10 0 18 8 18 18 0 18-20 30-34 40z" fill="url(#lockGold)" stroke="#8C6A45" strokeWidth="1.2" />
        <path d="M14 50c0-6 5-10 10-10" stroke="#FFF5F0" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity=".55" />
        {/* keyhole */}
        <circle cx="40" cy="58" r="5" fill="#4A1F32" />
        <path d="M37.5 60h5l1.5 11h-8z" fill="#4A1F32" />
      </motion.svg>
      {state === "open" && <Splash className="left-1/2 top-[60%]" />}
    </div>
  );
}
