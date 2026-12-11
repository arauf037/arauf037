"use client";
import { motion } from "framer-motion";
import { Scissors } from "lucide-react";
import Splash from "./Splash";

/** A satin ribbon with a bow, stretched across the screen. When `cut`, scissors glide in, snip, and the halves fall away. */
export default function Ribbon({ cut, onCut, className = "" }: { cut: boolean; onCut: () => void; className?: string }) {
  const fall = { duration: 1, delay: 0.62, ease: [0.5, 0, 0.75, 0.4] as const };
  return (
    <div className={`absolute h-9 ${className}`}>
      <button type="button" onClick={onCut} aria-label="Cut the ribbon" className="absolute inset-x-0 -inset-y-4 z-10" />
      {/* two halves of the ribbon */}
      <motion.div className="ribbon absolute inset-y-0 left-0 w-1/2 origin-left"
        animate={cut ? { rotate: 24, y: 260, opacity: 0 } : { rotate: 0 }} transition={fall} />
      <motion.div className="ribbon absolute inset-y-0 right-0 w-1/2 origin-right"
        animate={cut ? { rotate: -24, y: 260, opacity: 0 } : { rotate: 0 }} transition={fall} />
      {/* bow */}
      <motion.svg viewBox="0 0 140 90" className="pointer-events-none absolute left-1/2 top-1/2 w-[7.5rem] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_6px_8px_rgb(20_6_14/.55)]"
        animate={cut ? { y: 340, rotate: 50, opacity: 0 } : { scale: [1, 1.04, 1] }}
        transition={cut ? { ...fall, delay: 0.55 } : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }}>
        <defs>
          <linearGradient id="satin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#E6889F" /><stop offset=".35" stopColor="#C24D6E" /><stop offset=".7" stopColor="#8C2F4B" /><stop offset="1" stopColor="#6E1F38" />
          </linearGradient>
        </defs>
        <path d="M62 50L40 88 52 86 58 96 70 56z" fill="url(#satin)" />
        <path d="M78 50l22 38-12-2-6 10-12-40z" fill="url(#satin)" />
        <path d="M70 46C52 46 14 66 8 44 2 22 30 6 50 22c10 8 16 16 20 24z" fill="url(#satin)" stroke="#D9B68C" strokeWidth="1.2" />
        <path d="M70 46c18 0 56 20 62-2 6-22-22-38-42-22-10 8-16 16-20 24z" fill="url(#satin)" stroke="#D9B68C" strokeWidth="1.2" />
        <path d="M24 38c14 0 30 4 44 8M116 38c-14 0-30 4-44 8" stroke="#F3C6CF" strokeWidth="1.5" fill="none" opacity=".55" />
        <rect x="60" y="36" width="20" height="20" rx="7" fill="url(#satin)" stroke="#D9B68C" strokeWidth="1.2" />
      </motion.svg>
      {/* scissors glide along the ribbon and snip at the centre */}
      {cut && (
        <>
          <motion.span className="pointer-events-none absolute left-0 top-1/2 z-20 -mt-6 grid size-12 place-items-center rounded-full bg-ivory text-burgundy shadow-lg"
            initial={{ x: -60, opacity: 0, rotate: 0 }}
            animate={{ x: ["-60px", "calc(50vw - 24px)", "calc(50vw - 24px)", "calc(50vw - 24px)"], opacity: [0, 1, 1, 0], rotate: [0, 0, -28, 0], scale: [1, 1, 1.15, 0.8] }}
            transition={{ duration: 1, times: [0, 0.5, 0.62, 1], ease: "easeInOut" }}>
            <Scissors aria-hidden className="size-6" strokeWidth={1.8} />
          </motion.span>
          <motion.span className="absolute left-1/2 top-1/2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.01 }}>
            <Splash />
          </motion.span>
        </>
      )}
    </div>
  );
}
