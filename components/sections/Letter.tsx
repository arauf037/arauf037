"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import { GoldLattice, Sprig, WaxSeal } from "@/components/ui/Ornaments";
import { letter } from "@/content/letter";
import { usePendingStep } from "@/lib/steps";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Letter() {
  const [open, setOpen] = useState(false);
  usePendingStep(open ? null : { label: "Open the letter", run: () => setOpen(true) });
  return (
    <section id="letter" aria-labelledby="letter-title" className="velvet relative min-h-full overflow-hidden pt-20 pb-28">
      <div aria-hidden className="sheen absolute inset-0" />
      <GoldLattice opacity={0.075} fade="linear-gradient(#000, rgb(0 0 0 / .4) 40%, transparent 75%)" />
      <div className="shell relative">
        <SectionHeader id="letter-title" tone="dark" eyebrow="Chapter II · A few words" title="Something I wanted" accent="to tell you" />

        <AnimatePresence mode="wait" initial={false}>
          {!open ? (
            /* the sealed envelope */
            <motion.button
              key="sealed" type="button" onClick={() => setOpen(true)} aria-label={`${letter.openLabel}. ${letter.openHint}`}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.96 }} whileTap={{ scale: 0.98 }}
              className="paper relative mx-auto block w-full max-w-sm overflow-hidden rounded-2xl border border-gold/80 px-6 pb-9 pt-14 text-center shadow-[var(--shadow-lift)]"
            >
              {/* envelope flap */}
              <svg aria-hidden viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-[5.5rem] w-full">
                <path d="M0 0 L50 36 L100 0" fill="rgb(217 182 140 / .14)" stroke="rgb(217 182 140 / .7)" strokeWidth=".4" vectorEffect="non-scaling-stroke" />
              </svg>
              <WaxSeal className="relative mx-auto size-16" />
              <span className="display mt-5 block text-[1.6rem]">{letter.openLabel}</span>
              <span className="mt-1 block text-[13px] text-plum">{letter.openHint}</span>
              <Sprig className="absolute bottom-2 left-2 size-10 opacity-80" color="#C9A274" />
              <Sprig className="absolute bottom-2 right-2 size-10 -scale-x-100 opacity-80" color="#C9A274" />
            </motion.button>
          ) : (
            <motion.div key="letter" className="relative mx-auto mt-4" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease }}>
              <WaxSeal className="absolute -top-7 left-1/2 z-10 size-14 -translate-x-1/2" />
              <article lang="ur" dir="rtl" aria-label="Letter"
                className="paper relative rounded-2xl border border-gold/80 px-7 pb-8 pt-11 shadow-[var(--shadow-lift)] sm:px-12 sm:pb-12 sm:pt-14">
                <Sprig className="absolute left-2 top-2 size-11 opacity-80" color="#C9A274" />
                <Sprig className="absolute bottom-2 left-2 size-11 -scale-y-100 opacity-80" color="#C9A274" />
                <p dir="ltr" lang="en" className="relative text-right text-[11px] uppercase tracking-[0.22em] text-goldink">{letter.date}</p>
                {letter.to && (
                  <Reveal y={10} className="relative mt-4">
                    <p className="urdu text-[1.7rem] text-burgundy sm:text-[1.9rem]">{letter.to}</p>
                  </Reveal>
                )}
                {letter.greeting && (
                  <Reveal y={10} className="relative mt-4">
                    <p className="urdu text-[1.4rem] text-plum sm:text-[1.6rem]">{letter.greeting}</p>
                  </Reveal>
                )}
                <div className="relative mt-4 space-y-5">
                  {letter.paragraphs.map((p, i) => (
                    <Reveal key={i} delay={0.15 * i} y={10}>
                      <p className="urdu text-[1.15rem] text-burgundy sm:text-[1.3rem]">{p}</p>
                    </Reveal>
                  ))}
                </div>
                <Reveal delay={0.5} y={8} className="relative mt-8">
                  <div aria-hidden className="mb-3 ms-0 h-px w-16 bg-[linear-gradient(90deg,transparent,#D9B68C)]" />
                  <p className="urdu text-base text-plum">{letter.signatureLead}</p>
                  <p className="urdu text-2xl text-plum">{letter.signatureName}</p>
                </Reveal>
              </article>
            </motion.div>
          )}
        </AnimatePresence>

        {open && (
          <button type="button" onClick={() => setOpen(false)} className="mx-auto mt-6 block min-h-11 px-4 text-[13px] text-gold underline underline-offset-4">
            Fold the letter
          </button>
        )}
      </div>
    </section>
  );
}
