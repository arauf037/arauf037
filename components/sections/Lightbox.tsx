"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Photo from "@/components/ui/Photo";
import type { PhotoItem } from "@/content/types";

export default function Lightbox({ photos, index, onClose }: { photos: PhotoItem[]; index: number; onClose: () => void }) {
  const [[i, dir], setPage] = useState<[number, number]>([index, 0]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const n = photos.length;

  const go = useCallback((d: number) => setPage(([cur]) => [(cur + d + n) % n, d]), [n]);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      document.documentElement.style.overflow = prevOverflow;
      prevFocus?.focus();
    };
  }, [go, onClose]);

  const p = photos[i];
  return (
    <motion.div
      role="dialog" aria-modal="true" aria-label="Photo viewer"
      className="fixed inset-0 z-50 flex flex-col bg-burgundy/[0.97] text-ivory backdrop-blur-sm"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between px-4 pt-[max(1rem,env(safe-area-inset-top))]">
        <span className="text-[13px] tabular-nums text-ivory/70">{i + 1} / {n}</span>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="grid size-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20">
          <X aria-hidden className="size-5" strokeWidth={1.6} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-4" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={i} custom={dir}
            variants={{
              enter: (d: number) => ({ x: d > 0 ? 70 : d < 0 ? -70 : 0, opacity: 0 }),
              center: { x: 0, opacity: 1 },
              exit: (d: number) => ({ x: d > 0 ? -70 : 70, opacity: 0 }),
            }}
            initial="enter" animate="center" exit="exit" transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.25}
            onDragEnd={(_, { offset, velocity }) => {
              if (offset.x < -70 || velocity.x < -450) go(1);
              else if (offset.x > 70 || velocity.x > 450) go(-1);
            }}
            className="w-[min(92vw,34rem)] max-h-full cursor-grab touch-pan-y active:cursor-grabbing"
          >
            <Photo photo={{ ...p, ratio: p.ratio ?? "4/5" }} fit="contain" className="max-h-[68dvh] rounded-xl" />
          </motion.div>
        </AnimatePresence>

        {n > 1 && (
          <>
            <button type="button" aria-label="Previous photo" onClick={() => go(-1)} className="absolute start-3 hidden size-11 place-items-center rounded-full bg-white/10 hover:bg-white/20 md:grid"><ChevronLeft aria-hidden className="size-5" /></button>
            <button type="button" aria-label="Next photo" onClick={() => go(1)} className="absolute end-3 hidden size-11 place-items-center rounded-full bg-white/10 hover:bg-white/20 md:grid"><ChevronRight aria-hidden className="size-5" /></button>
          </>
        )}
      </div>

      <p className="min-h-16 px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3 text-center text-[14px] text-ivory/80">{p.caption}</p>
    </motion.div>
  );
}
