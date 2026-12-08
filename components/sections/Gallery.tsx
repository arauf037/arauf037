"use client";
import { useCallback, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useBackToClose } from "@/lib/useBackToClose";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { FloralLattice, Sprig } from "@/components/ui/Ornaments";
import Lightbox from "./Lightbox";
import { gallery } from "@/content/gallery";

// A gentle scrapbook tilt, fixed per position so it never jumps.
const TILT = ["-rotate-[1.8deg]", "rotate-[1.4deg]", "rotate-[1deg]", "-rotate-[1.2deg]", "rotate-[1.6deg]", "-rotate-[0.8deg]"];

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  useBackToClose(open !== null, close);
  const [lead, ...rest] = gallery;
  return (
    <section id="family" aria-labelledby="family-title" className="blush relative min-h-full overflow-hidden pt-20 pb-28">
      <FloralLattice opacity={0.15} />
      <div className="shell shell-wide relative">
        <SectionHeader id="family-title" eyebrow="Chapter IV · Family moments" title="The best part of" accent="our little world" text="Tap any photo to see it bigger, then swipe." />

        {lead && (
          <Reveal className="relative mx-auto mb-10 max-w-xl px-2">
            <motion.button type="button" onClick={() => setOpen(0)} whileTap={{ scale: 0.985 }} aria-label={`Open photo 1 of ${gallery.length}`}
              className="print relative block w-full overflow-hidden rounded-md">
              <Photo photo={{ ...lead, ratio: "4/3" }} />
              {lead.caption && (
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-[linear-gradient(transparent,rgb(46_18_32/.6))] px-4 pb-3 pt-10 text-start">
                  <span className="display text-xl italic text-ivory">{lead.caption}</span>
                  <span className="text-[11px] tracking-[0.16em] text-gold">1 / {gallery.length}</span>
                </span>
              )}
            </motion.button>
            <Sprig className="absolute -left-3 -top-6 size-12" color="#C9A274" />
          </Reveal>
        )}

        <div className="mx-auto max-w-xl columns-2 gap-5 px-2 sm:max-w-3xl sm:columns-3">
          {rest.map((p, i) => (
            <Reveal key={p.src} delay={(i % 3) * 0.06} className="mb-6 break-inside-avoid">
              <motion.button type="button" onClick={() => setOpen(i + 1)} whileTap={{ scale: 0.98 }} aria-label={`Open photo ${i + 2} of ${gallery.length}`}
                className={`print block w-full overflow-hidden rounded-md ${TILT[i % TILT.length]}`}>
                <Photo photo={p} />
              </motion.button>
            </Reveal>
          ))}
        </div>
      </div>
      {createPortal(<AnimatePresence>{open !== null && <Lightbox photos={gallery} index={open} onClose={close} />}</AnimatePresence>, document.body)}
    </section>
  );
}
