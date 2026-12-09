"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import { FloralLattice, RingsIcon } from "@/components/ui/Ornaments";
import { messages, type Message } from "@/content/messages";
import { usePendingStep } from "@/lib/steps";

function Card({ m, i, open, onToggle }: { m: Message; i: number; open: boolean; onToggle: () => void }) {
  return (
    <Reveal delay={(i % 2) * 0.08} className={i % 2 ? "sm:mt-8" : ""}>
      <motion.button
        id={`card-${i}`} type="button" onClick={onToggle} aria-expanded={open} whileTap={{ scale: 0.985 }}
        className={`paper flex min-h-[6.5rem] w-full flex-col rounded-2xl border px-5 py-4 text-start transition-[border-color,box-shadow] duration-500 ${open ? "border-rose shadow-[0_14px_28px_-16px_rgb(74_31_50/.5),inset_0_0_0_5px_var(--color-paper),inset_0_0_0_6px_rgb(201_135_155/.45)]" : "border-gold/65 shadow-[0_2px_6px_-2px_rgb(74_31_50/.12),inset_0_0_0_5px_var(--color-paper),inset_0_0_0_6px_rgb(217_182_140/.3)]"}`}
      >
        <span className="flex w-full items-center justify-between">
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-plum">{m.label}</span>
          <span className="display text-xl text-goldink">{String(i + 1).padStart(2, "0")}</span>
        </span>
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="msg" lang="ur" dir="rtl" className="urdu mt-3 block w-full text-[1.1rem]"
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}
            >
              {m.urdu}
            </motion.span>
          ) : (
            <motion.span
              key="hint" className="mt-auto flex items-center gap-2 pt-4 text-[13px] text-plum"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
            >
              <span className="foil grid size-[26px] place-items-center rounded-full shadow-[0_2px_5px_rgb(74_31_50/.3),inset_0_1px_0_rgb(255_255_255/.6)]"><RingsIcon className="h-[9px] w-[15px]" color="#4A1F32" stroke={2.2} gem={false} /></span>
              Tap to open
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </Reveal>
  );
}

export default function Messages() {
  const [opened, setOpened] = useState<boolean[]>(() => messages.map(() => false));
  const toggle = (i: number) => setOpened((o) => o.map((v, k) => (k === i ? !v : v)));
  const next = opened.indexOf(false);
  usePendingStep(next < 0 ? null : {
    label: next === 0 ? "Open the first card" : "Open the next card",
    run: () => {
      setOpened((o) => o.map((v, k) => (k === next ? true : v)));
      setTimeout(() => document.getElementById(`card-${next}`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
    },
  });
  return (
    <section id="words" aria-labelledby="words-title" className="linen relative min-h-full overflow-hidden pt-20 pb-28">
      <FloralLattice />
      <div className="shell shell-wide relative">
        <SectionHeader id="words-title" eyebrow="Chapter III · Little things" title="Things I don't" accent="always say" />
        <div className="mx-auto grid max-w-xl gap-3 sm:max-w-3xl sm:grid-cols-2">
          {messages.map((m, i) => <Card key={m.id} m={m} i={i} open={opened[i]} onToggle={() => toggle(i)} />)}
        </div>
      </div>
    </section>
  );
}
