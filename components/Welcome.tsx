"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Scissors } from "lucide-react";
import Ribbon from "@/components/fx/Ribbon";
import Photo from "@/components/ui/Photo";
import { GoldLattice, Moon, RingsIcon, Sprig, StarField } from "@/components/ui/Ornaments";
import { site } from "@/content/site";
import { dotDate, together } from "@/lib/dates";

const ease = [0.22, 1, 0.36, 1] as const;
const STARS = [
  { top: "4%", left: "11%", size: 10 }, { top: "14%", left: "5%", size: 6, o: 0.7, delay: "1.6s" },
  { top: "5.5%", left: "88%", size: 7, o: 0.8, delay: "3s" }, { top: "31%", left: "90%", size: 12, delay: "0.8s" },
  { top: "40%", left: "6%", size: 8, o: 0.6, delay: "2.4s" },
];

export default function Welcome({ onOpen }: { onOpen: () => void }) {
  const h = site.hero;
  const t = together(site.weddingDate, site.anniversaryDate);
  const reduce = useReducedMotion();
  const [cut, setCut] = useState(false);
  const snip = () => {
    if (cut) return;
    if (reduce) return onOpen();
    setCut(true);
    setTimeout(() => { try { navigator.vibrate?.(18); } catch {} }, 600);
    setTimeout(onOpen, 1650);
  };
  return (
    <motion.section
      aria-label="Welcome"
      className="velvet fixed inset-0 z-40 flex flex-col overflow-hidden text-ivory"
      exit={{ opacity: 0, y: -28 }}
      transition={{ duration: 0.8, ease }}
    >
      <div aria-hidden className="sheen absolute inset-0" />
      <GoldLattice opacity={0.085} />
      <motion.div aria-hidden initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6, delay: 0.8 }}>
        <StarField stars={STARS} />
      </motion.div>

      <div className="shell relative flex min-h-0 flex-1 flex-col items-center safe-top text-center">
        <motion.p className="eyebrow mt-4 !text-gold" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.2 }}>
          {h.eyebrow}
        </motion.p>
        <motion.h1 className="display mt-2.5 text-[2.75rem] leading-[1.02] sm:text-6xl"
          initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.35, ease }}>
          Happy <em className="foil-text">Anniversary</em>
        </motion.h1>
        <motion.p className="mt-2.5 max-w-[18rem] text-[15px] text-ivory/80 text-pretty"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.6 }}>
          {h.text}
        </motion.p>

        {/* the arch: photo, double gold frame, sprigs, and the moon rising behind its shoulder */}
        <motion.div className="relative mt-12 flex min-h-[9rem] w-full flex-1 items-center justify-center"
          initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.5, ease }}>
          <div className="relative h-full max-h-[18rem] w-[60%] max-w-[15rem]">
            <motion.div aria-hidden className="pointer-events-none absolute -inset-[11px] rounded-t-[999px] rounded-b-[30px] border border-gold/80"
              initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.6, delay: 0.9, ease }} />
            <div aria-hidden className="pointer-events-none absolute -inset-4 rounded-t-[999px] rounded-b-[34px] border border-gold/30" />
            <Photo photo={h.photo} fill priority className="rounded-t-[999px] rounded-b-[22px] shadow-[var(--shadow-lift)]" />
            <Sprig className="absolute -bottom-3 -left-9 size-[62px]" />
            <Sprig className="absolute -bottom-3 -right-9 size-[62px] -scale-x-100" />
            <motion.div className="absolute -right-12 -top-12 size-[6.5rem]"
              initial={{ opacity: 0, y: 10, rotate: -10 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 1.8, delay: 0.7, ease }}>
              <Moon className="size-full" />
            </motion.div>
          </div>
          <Ribbon cut={cut} onCut={snip} className="-inset-x-5 top-[68%]" />
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }}>
          <p className="mt-7 flex items-center justify-center gap-2.5 text-[12px] tracking-[0.18em] text-gold">
            <span>{dotDate(site.weddingDate)}</span><RingsIcon className="h-[17px] w-[30px]" /><span>{dotDate(site.anniversaryDate)}</span>
          </p>
          <p className="display mt-1.5 text-[1.3rem] italic text-ivory/90">
            {t.yearsWord} years · {t.days.toLocaleString("en-US")} days
          </p>
        </motion.div>

        <motion.div className="safe-bottom w-full pt-5 pb-2"
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1.2, ease }}>
          <motion.button type="button" onClick={snip} whileTap={{ scale: 0.97 }} animate={{ opacity: cut ? 0 : 1 }}
            className="foil group mx-auto flex min-h-[52px] items-center gap-3 rounded-full px-8 text-[15px] font-semibold tracking-wide text-burgundy shadow-[0_16px_32px_-14px_rgb(20_6_14/.85),inset_0_1px_0_rgb(255_255_255/.6),inset_0_0_0_1px_rgb(255_245_240/.35)]">
            <Scissors aria-hidden className="size-4 transition-transform group-hover:-rotate-12" strokeWidth={1.8} />
            {h.cta}
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
}
