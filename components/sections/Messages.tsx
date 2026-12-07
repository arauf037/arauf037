"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import { messages, type Message } from "@/content/messages";

function Card({ m, i }: { m: Message; i: number }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal delay={(i % 2) * 0.08} className={i % 2 ? "sm:mt-8" : ""}>
      <motion.button
        type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} whileTap={{ scale: 0.985 }}
        className={`flex min-h-[9.5rem] w-full flex-col rounded-2xl border p-5 text-start shadow-soft transition-colors duration-500 ${open ? "border-rose/40 bg-paper" : "border-champagne bg-white"}`}
      >
        <span className="flex w-full items-center justify-between">
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-stone-deep">{m.label}</span>
          <span className="display text-lg text-rose">{String(i + 1).padStart(2, "0")}</span>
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
              key="hint" className="mt-auto flex items-center gap-2 pt-6 text-[13px] text-stone-deep"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
            >
              <span className="grid size-6 place-items-center rounded-full bg-champagne/70 text-rose-deep"><Plus aria-hidden className="size-3.5" /></span>
              Tap to open
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </Reveal>
  );
}

export default function Messages() {
  return (
    <section id="words" aria-labelledby="words-title" className="py-20 sm:py-24">
      <div className="shell shell-wide">
        <SectionHeader id="words-title" eyebrow="Little things" title="Things I don't always say" text="Open them whenever you like. There's no order." />
        <div className="mx-auto grid max-w-xl gap-4 sm:max-w-3xl sm:grid-cols-2">
          {messages.map((m, i) => <Card key={m.id} m={m} i={i} />)}
        </div>
      </div>
    </section>
  );
}
