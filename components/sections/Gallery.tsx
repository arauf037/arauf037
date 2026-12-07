"use client";
import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import Lightbox from "./Lightbox";
import { gallery } from "@/content/gallery";

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  return (
    <section id="family" aria-labelledby="family-title" className="bg-gold/15 py-20 sm:py-24">
      <div className="shell shell-wide">
        <SectionHeader id="family-title" eyebrow="Family moments" title="The best part of our little world" text="Tap any photo to see it bigger, then swipe through." />
        <div className="mx-auto max-w-xl columns-2 gap-3 sm:max-w-3xl sm:columns-3">
          {gallery.map((p, i) => (
            <Reveal key={p.src} delay={(i % 3) * 0.06} className="mb-3 break-inside-avoid">
              <motion.button
                type="button" onClick={() => setOpen(i)} whileTap={{ scale: 0.98 }} aria-label={`Open photo ${i + 1} of ${gallery.length}`}
                className="block w-full overflow-hidden rounded-xl shadow-soft"
              >
                <Photo photo={p} className="rounded-xl" />
              </motion.button>
            </Reveal>
          ))}
        </div>
      </div>
      <AnimatePresence>{open !== null && <Lightbox photos={gallery} index={open} onClose={close} />}</AnimatePresence>
    </section>
  );
}
