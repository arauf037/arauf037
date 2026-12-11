"use client";
import { AnimatePresence, motion } from "framer-motion";
import Splash from "./Splash";

/** A wrapped gift: wobbles gently, then the lid flies off with light rays and a splash when opened. */
export default function GiftBox({ opening, onOpen }: { opening: boolean; onOpen: () => void }) {
  return (
    <button type="button" onClick={onOpen} disabled={opening} aria-label="Open your gift"
      className="relative mx-auto block size-48 outline-none">
      {/* light rays + splash from inside the box */}
      <AnimatePresence>
        {opening && (
          <motion.span key="rays" aria-hidden className="gift-rays absolute left-1/2 top-[42%] size-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full"
            initial={{ opacity: 0, scale: 0.2 }} animate={{ opacity: [0, 1, 0.9, 0], scale: [0.2, 1, 1.15, 1.3] }} transition={{ duration: 1.6, ease: "easeOut" }} />
        )}
      </AnimatePresence>
      {opening && <Splash className="left-1/2 top-[40%]" />}

      <motion.div className="absolute inset-0"
        animate={opening ? { rotate: [0, -4, 4, -3, 0], scale: [1, 1.04, 1, 1, 0.6], opacity: [1, 1, 1, 1, 0] } : { rotate: [0, -2.5, 2.5, -1.5, 0, 0, 0] }}
        transition={opening ? { duration: 1.3, times: [0, 0.12, 0.24, 0.36, 1], ease: "easeInOut" } : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }}>
        {/* glow under the box */}
        <span aria-hidden className="absolute -bottom-3 left-1/2 h-6 w-40 -translate-x-1/2 rounded-[50%] bg-black/40 blur-md" />
        {/* body */}
        <div className="gift-paper absolute bottom-0 left-[8%] h-[58%] w-[84%] rounded-b-xl rounded-t-sm shadow-[inset_0_-10px_24px_rgb(0_0_0/.25)]">
          <span className="gift-ribbon absolute inset-y-0 left-1/2 w-7 -translate-x-1/2" />
        </div>
        {/* lid + bow */}
        <motion.div className="absolute left-[3%] top-[30%] h-[17%] w-[94%]"
          animate={opening ? { y: -190, x: 70, rotate: 38, opacity: 0 } : { y: [0, -3, 0] }}
          transition={opening ? { duration: 0.9, delay: 0.32, ease: [0.3, 0.6, 0.4, 1] } : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }}>
          <div className="gift-paper absolute inset-0 rounded-md shadow-[0_6px_10px_-4px_rgb(0_0_0/.45)] brightness-110">
            <span className="gift-ribbon absolute inset-y-0 left-1/2 w-7 -translate-x-1/2" />
          </div>
          <svg viewBox="0 0 120 60" className="absolute -top-[3.4rem] left-1/2 w-32 -translate-x-1/2 drop-shadow-[0_3px_3px_rgb(0_0_0/.35)]">
            <defs>
              <linearGradient id="bow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F6E2B8" /><stop offset=".5" stopColor="#D9B68C" /><stop offset="1" stopColor="#A9824F" /></linearGradient>
            </defs>
            <path d="M60 52C44 50 14 58 8 40 3 24 22 14 36 24c10 7 18 18 24 28z" fill="url(#bow)" />
            <path d="M60 52c16-2 46 6 52-12 5-16-14-26-28-16-10 7-18 18-24 28z" fill="url(#bow)" />
            <path d="M28 34c10 2 20 9 30 16M92 34c-10 2-20 9-30 16" stroke="#8C6A45" strokeWidth="1.4" fill="none" opacity=".6" />
            <ellipse cx="60" cy="51" rx="9" ry="8" fill="url(#bow)" stroke="#8C6A45" strokeWidth="1" />
          </svg>
        </motion.div>
      </motion.div>
    </button>
  );
}
