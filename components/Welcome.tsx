"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Photo from "@/components/ui/Photo";
import { Moon, Star } from "@/components/ui/Illustrations";
import { site } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

// A handful of stars, placed by hand around the moon. Few and small on purpose.
const STARS = [
  { top: "3.5%", left: "17%", s: 11, d: "0s" },
  { top: "9%", left: "30%", s: 7, d: "1.6s" },
  { top: "4%", right: "20%", s: 8, d: "3s" },
  { top: "13%", right: "11%", s: 12, d: "0.8s" },
  { top: "17%", left: "9%", s: 6, d: "2.4s" },
] as const;

export default function Welcome({ onOpen }: { onOpen: () => void }) {
  const h = site.hero;
  return (
    <motion.section
      aria-label="Welcome"
      className="fixed inset-0 z-40 flex flex-col overflow-hidden bg-burgundy text-ivory"
      exit={{ opacity: 0, y: -28 }}
      transition={{ duration: 0.8, ease }}
    >
      {/* one soft plum glow, like light from the moon */}
      <div aria-hidden className="pointer-events-none absolute -top-32 left-1/2 size-[30rem] -translate-x-1/2 rounded-full bg-plum/45 blur-3xl" />

      {STARS.map((st, i) => (
        <motion.span
          key={i} aria-hidden className="pointer-events-none absolute"
          style={{ top: st.top, left: "left" in st ? st.left : undefined, right: "right" in st ? st.right : undefined, width: st.s, height: st.s }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4, delay: 0.8 + i * 0.25 }}
        >
          <Star className="twinkle size-full" style={{ animationDelay: st.d }} />
        </motion.span>
      ))}

      <div className="shell relative flex min-h-0 flex-1 flex-col items-center safe-top text-center">
        <motion.div
          className="mt-1 h-[4.25rem] w-[4.25rem] sm:h-24 sm:w-24"
          initial={{ opacity: 0, y: -8, rotate: -8 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 1.4, ease }}
        >
          <Moon className="size-full" />
        </motion.div>

        <motion.p className="eyebrow mt-3 !text-gold" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.3 }}>
          {h.eyebrow}
        </motion.p>

        <motion.h1
          className="display mt-2.5 text-[2.6rem] leading-[1.02] sm:text-6xl"
          initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.45, ease }}
        >
          Our <span className="italic text-rose">Little</span> World
        </motion.h1>

        <motion.p
          className="mt-2.5 max-w-xs text-[15px] text-ivory/80 text-pretty"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.7 }}
        >
          {h.text}
        </motion.p>

        {/* editorial arch crop: the photograph stays the hero */}
        <motion.div
          className="relative mt-5 flex min-h-[9rem] w-full flex-1 items-center justify-center"
          initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.6, ease }}
        >
          <div className="relative h-full max-h-[26rem] w-[74%] max-w-[21rem]">
            <Photo photo={h.photo} fill priority className="rounded-t-[999px] rounded-b-[1.75rem] shadow-[var(--shadow-lift)]" />
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -inset-2.5 rounded-t-[999px] rounded-b-[2.1rem] border border-gold/70"
              initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.6, delay: 1, ease }}
            />
          </div>
        </motion.div>

        <motion.div
          className="safe-bottom w-full pt-5 pb-2"
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1.1, ease }}
        >
          <motion.button
            type="button" onClick={onOpen} whileTap={{ scale: 0.97 }}
            className="group mx-auto flex min-h-12 items-center gap-3 rounded-full bg-ivory px-8 text-[15px] font-medium tracking-wide text-burgundy shadow-[var(--shadow-lift)] transition-colors hover:bg-gold"
          >
            {h.cta}
            <ArrowRight aria-hidden className="size-4 text-plum transition-transform group-hover:translate-x-1" strokeWidth={1.75} />
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
}
