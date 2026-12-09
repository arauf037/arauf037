"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import { FloralLattice, GoldLattice, Kaaba, Moon, StarField } from "@/components/ui/Ornaments";
import { dua } from "@/content/dua";
import { usePendingStep } from "@/lib/steps";

const STARS = [
  { top: "22%", left: "18%", size: 8 }, { top: "36%", left: "10%", size: 5, o: 0.7, delay: "2s" },
  { top: "30%", left: "80%", size: 6, o: 0.8, delay: "1s" }, { top: "47%", left: "88%", size: 9, delay: "3s" },
];

export default function Dua() {
  const [ameen, setAmeen] = useState(false);
  useEffect(() => { setAmeen(localStorage.getItem("olw-ameen") === "1"); }, []);
  const toggle = () => setAmeen((a) => { localStorage.setItem("olw-ameen", a ? "0" : "1"); return !a; });
  usePendingStep(ameen ? null : { label: "Say Ameen together", run: toggle });

  return (
    <section id="dua" aria-labelledby="dua-title" className="linen relative min-h-full overflow-hidden pt-20 pb-28">
      <FloralLattice opacity={0.12} />
      <div className="shell relative text-center">
        <SectionHeader id="dua-title" eyebrow={`Chapter VI · ${dua.eyebrow}`} title="One prayer," accent="for next year" />

        {/* a window onto the night sky over the Haram */}
        <Reveal className="relative mx-auto h-[12rem] w-[13rem]">
          <div aria-hidden className="absolute -inset-2 rounded-t-[999px] rounded-b-[22px] border border-gold/85" />
          <div className="night absolute inset-0 overflow-hidden rounded-t-[999px] rounded-b-[16px] shadow-[0_24px_40px_-20px_rgb(46_18_32/.8)]">
            <div aria-hidden className="sheen absolute inset-0" />
            <GoldLattice opacity={0.1} fade="linear-gradient(#000, transparent 85%)" />
            <StarField stars={STARS} />
            <Moon className="absolute left-1/2 top-5 size-10 -translate-x-1/2" shade="#2E1220" />
            <div className="absolute inset-x-0 -bottom-0.5 flex justify-center"><Kaaba className="h-[7rem] w-[7.5rem]" /></div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p lang="ar" dir="rtl" className="mt-5 font-arabic text-[1.75rem] leading-relaxed text-goldink">{dua.arabic}</p>
          <p className="text-[10px] uppercase tracking-[0.24em] text-plum">{dua.arabicMeaning}</p>
        </Reveal>
        <Reveal delay={0.2}>
          <p lang="ur" dir="rtl" className="urdu mx-auto mt-4 max-w-sm text-center text-[1.15rem] text-burgundy">{dua.urdu}</p>
        </Reveal>

        <Reveal delay={0.3} className="mt-5 flex flex-col items-center gap-2">
          <motion.button type="button" onClick={toggle} aria-pressed={ameen} whileTap={{ scale: 0.96 }}
            className="foil flex min-h-12 items-center gap-2.5 rounded-full px-7 text-[14px] font-semibold text-burgundy shadow-[0_12px_24px_-12px_rgb(74_31_50/.6),inset_0_1px_0_rgb(255_255_255/.6)]">
            {ameen
              ? <><span lang="ur" className="font-urdu text-[1.05rem] leading-[1.9]">{dua.ameenDone}</span><span>· {dua.ameenNote}</span></>
              : dua.ameenButton}
          </motion.button>
          <span className="text-[11px] uppercase tracking-[0.2em] text-goldink">{dua.season}</span>
        </Reveal>
      </div>
    </section>
  );
}
