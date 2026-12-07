"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Photo from "@/components/ui/Photo";
import { site } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Welcome({ onOpen }: { onOpen: () => void }) {
  const h = site.hero;
  return (
    <motion.section
      aria-label="Welcome"
      className="fixed inset-0 z-40 flex flex-col overflow-hidden bg-ivory"
      exit={{ opacity: 0, y: -28 }}
      transition={{ duration: 0.8, ease }}
    >
      {/* soft warm light, a single quiet wash (not a gradient hero) */}
      <div aria-hidden className="pointer-events-none absolute -top-24 left-1/2 size-[28rem] -translate-x-1/2 rounded-full bg-champagne/50 blur-3xl" />

      <div className="shell relative flex min-h-0 flex-1 flex-col items-center safe-top text-center">
        <motion.p className="eyebrow mt-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.2 }}>
          {h.eyebrow}
        </motion.p>

        <motion.h1
          className="display mt-3 text-[2.75rem] leading-[1.02] sm:text-6xl"
          initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.35, ease }}
        >
          Our <span className="italic text-rose-deep">Little</span> World
        </motion.h1>

        <motion.p
          className="mt-3 max-w-xs text-[15px] text-stone-deep text-pretty"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.6 }}
        >
          {h.text}
        </motion.p>

        {/* editorial arch crop */}
        <motion.div
          className="relative mt-6 flex min-h-[10rem] w-full flex-1 items-center justify-center"
          initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.5, ease }}
        >
          <div className="relative h-full max-h-[28rem] w-[76%] max-w-[22rem]">
            <Photo photo={h.photo} fill priority className="rounded-t-[999px] rounded-b-[1.75rem] shadow-soft" />
            {/* a fine offset outline that settles into place once (CSS shape, so it never distorts) */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -inset-2.5 rounded-t-[999px] rounded-b-[2.1rem] border border-rose/70"
              initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.6, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </motion.div>

        <motion.div
          className="safe-bottom w-full pt-6 pb-2"
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1, ease }}
        >
          <motion.button
            type="button" onClick={onOpen} whileTap={{ scale: 0.97 }}
            className="group mx-auto flex min-h-12 items-center gap-3 rounded-full bg-charcoal px-8 text-[15px] font-medium tracking-wide text-ivory shadow-soft"
          >
            {h.cta}
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={1.75} />
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
}
