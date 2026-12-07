"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MailOpen } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import { letter } from "@/content/letter";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Letter() {
  const [open, setOpen] = useState(false);
  return (
    <section id="letter" aria-labelledby="letter-title" className="bg-burgundy py-20 sm:py-24">
      <div className="shell">
        <SectionHeader id="letter-title" tone="dark" eyebrow="A few words" title="Something I wanted to tell you" />

        <AnimatePresence mode="wait" initial={false}>
          {!open ? (
            <motion.button
              key="sealed" type="button" onClick={() => setOpen(true)}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.96 }} whileTap={{ scale: 0.98 }}
              className="paper mx-auto flex w-full max-w-sm flex-col items-center gap-3 rounded-2xl border border-gold/60 px-6 py-10 shadow-[var(--shadow-lift)]"
            >
              <span className="grid size-14 place-items-center rounded-full bg-gold/35 text-plum">
                <MailOpen aria-hidden className="size-6" strokeWidth={1.4} />
              </span>
              <span className="display text-2xl">{letter.openLabel}</span>
              <span className="text-[13px] text-plum">{letter.openHint}</span>
            </motion.button>
          ) : (
            <motion.article
              key="letter" lang="ur" dir="rtl" aria-label="Letter"
              initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease }}
              className="paper mx-auto rounded-[1.25rem] border border-gold/60 px-6 py-10 shadow-[var(--shadow-lift)] sm:px-12 sm:py-14"
            >
              <p dir="ltr" lang="en" className="mb-6 text-start text-[11px] uppercase tracking-[0.22em] text-plum">{letter.date}</p>
              <div className="space-y-6">
                {letter.paragraphs.map((p, i) => (
                  <Reveal key={i} delay={0.15 * i} y={10}>
                    <p className="urdu text-[1.15rem] text-burgundy sm:text-[1.3rem]">{p}</p>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={0.5} y={8} className="mt-10">
                <div aria-hidden className="mb-5 h-px w-16 bg-gold ms-auto" />
                <p className="urdu text-base text-plum">{letter.signatureLead}</p>
                <p className="urdu text-2xl text-plum">{letter.signatureName}</p>
              </Reveal>
            </motion.article>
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
