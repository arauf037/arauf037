"use client";
import { useCallback, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useBackToClose } from "@/lib/useBackToClose";
import { usePendingStep } from "@/lib/steps";
import { Play } from "lucide-react";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { GoldLattice, Moon } from "@/components/ui/Ornaments";
import FilmPlayer, { filmLength } from "@/components/film/FilmPlayer";
import { film } from "@/content/film";

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

export default function Film() {
  const [open, setOpen] = useState(false);
  const [watched, setWatched] = useState(false);
  const play = () => { setOpen(true); setWatched(true); };
  usePendingStep(watched ? null : { label: "Play our film", run: play });
  const close = useCallback(() => setOpen(false), []);
  useBackToClose(open, close);
  const cover = film.photos[0];
  return (
    <section id="film" aria-labelledby="film-title" className="velvet relative flex min-h-full flex-col justify-center overflow-hidden pt-20 pb-28">
      <div aria-hidden className="sheen absolute inset-0" />
      <GoldLattice opacity={0.075} />
      <div className="shell relative">
        <SectionHeader id="film-title" tone="dark" eyebrow="Chapter V · Our film" title="A little film," accent="just for you" text="Turn the sound up. A few minutes of us, with our song." />

        <Reveal>
          <motion.button type="button" onClick={play} whileTap={{ scale: 0.985 }} aria-label={`Play our film, ${mmss(filmLength())}`}
            className="group relative mx-auto block w-full max-w-sm overflow-hidden rounded-[1.25rem] border border-gold/70 text-start shadow-[var(--shadow-lift)]">
            <div className="relative">
              {cover && <Photo photo={{ ...cover, ratio: "4/5" }} />}
              <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(46_18_32/.25),rgb(46_18_32/.15)_40%,rgb(46_18_32/.85))]" />
              <Moon className="absolute right-4 top-4 size-12" />
              <span className="foil absolute left-1/2 top-1/2 grid size-[4.5rem] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full shadow-[0_16px_32px_-10px_rgb(20_6_14/.8),inset_0_1px_0_rgb(255_255_255/.6)] transition-transform group-hover:scale-105">
                <Play aria-hidden className="ml-1 size-7 fill-burgundy text-burgundy" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5 text-ivory">
                <p className="text-[11px] uppercase tracking-[0.24em] text-gold">{mmss(filmLength())} · {film.photos.length} photos</p>
                <p className="display mt-1 text-[1.9rem] leading-tight">{film.title}</p>
                <p className="mt-1 truncate text-[13px] text-ivory/80">♪ {film.song.title} · {film.song.artist}</p>
              </div>
            </div>
          </motion.button>
        </Reveal>
      </div>
      {createPortal(<AnimatePresence>{open && <FilmPlayer onClose={close} />}</AnimatePresence>, document.body)}
    </section>
  );
}
