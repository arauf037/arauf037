"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GoldLattice, RingsDivider, StarField } from "@/components/ui/Ornaments";
import GiftBox from "@/components/fx/GiftBox";
import Fireworks from "@/components/fx/Fireworks";
import { usePendingStep } from "@/lib/steps";
import { site } from "@/content/site";

const STARS = [
  { top: "8%", left: "14%", size: 9 }, { top: "17%", left: "8%", size: 6, o: 0.6, delay: "1.5s" },
  { top: "11%", left: "84%", size: 12, delay: "0.7s" }, { top: "24%", left: "90%", size: 7, o: 0.7, delay: "2.6s" },
  { top: "5%", left: "48%", size: 6, o: 0.5, delay: "3.4s" },
];
const ease = [0.22, 1, 0.36, 1] as const;
const HEART = "M60 100C38 84 8 64 8 36 8 20 20 8 35 8c11 0 19 6 25 15 6-9 14-15 25-15 15 0 27 12 27 28 0 28-30 48-52 64z";

/** The last screen: a gift to unwrap, then a neon heart, the closing words and gentle fireworks. */
export default function Closing() {
  const c = site.closing;
  const [stage, setStage] = useState<"closed" | "opening" | "open">("closed");
  const open = () => {
    if (stage !== "closed") return;
    setStage("opening");
    try { navigator.vibrate?.([12, 60, 24]); } catch {}
    setTimeout(() => setStage("open"), 1250);
  };
  usePendingStep(stage === "closed" ? { label: "Open your gift", run: open } : null);

  return (
    <section id="closing" aria-label="Closing" className="night relative flex min-h-full flex-col justify-center overflow-hidden px-5 pb-32 pt-24 text-ivory">
      <div aria-hidden className="sheen absolute inset-0" />
      <GoldLattice opacity={0.07} fade="linear-gradient(#000, rgb(0 0 0 / .3) 50%, transparent 80%)" />
      <StarField stars={STARS} />
      {stage === "open" && <Fireworks />}

      <AnimatePresence mode="wait">
        {stage !== "open" ? (
          <motion.div key="gift" className="shell relative text-center" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <motion.p className="eyebrow !text-gold" animate={{ opacity: stage === "opening" ? 0 : 1 }}>One last thing</motion.p>
            <motion.p className="display mt-3 text-[1.9rem] italic" animate={{ opacity: stage === "opening" ? 0 : 1 }}>A little gift, for you</motion.p>
            <div className="mt-14"><GiftBox opening={stage === "opening"} onOpen={open} /></div>
            <motion.p className="mt-10 text-[13px] text-ivory/70" animate={{ opacity: stage === "opening" ? 0 : [0.45, 1, 0.45] }}
              transition={{ duration: 2.4, repeat: stage === "opening" ? 0 : Infinity }}>Tap the gift to open it</motion.p>
          </motion.div>
        ) : (
          <motion.div key="open" className="shell relative text-center">
            {/* neon heart with the 8 inside: draws itself, then flickers on */}
            <motion.div className="relative mx-auto h-28 w-32" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.7, ease }}>
              <svg viewBox="0 0 120 108" className="neon-heart absolute inset-0 size-full overflow-visible">
                <path d={HEART} pathLength={1} />
              </svg>
              <span className="neon-8 display absolute inset-0 grid place-items-center pb-3 text-[3.4rem] leading-none">8</span>
            </motion.div>
            <p className="neon-text display mt-5 text-[2.3rem] italic leading-tight">Happy Anniversary</p>
            <motion.p className="display mt-5 text-[1.45rem] italic leading-snug text-balance text-ivory/95"
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1.6, ease }}>{c.text}</motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, delay: 2 }}>
              <div className="mt-6"><RingsDivider /></div>
              <p lang="ur" dir="rtl" className="urdu mt-4 text-center text-xl text-gold">{c.urdu}</p>
              <p className="mt-5 text-[11px] uppercase tracking-[0.3em] text-rose">{c.signature}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
