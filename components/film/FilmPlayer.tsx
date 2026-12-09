"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Pause, Play, RotateCcw, Volume2, VolumeX, X } from "lucide-react";
import Photo, { mediaUrl } from "@/components/ui/Photo";
import { GoldLattice, Moon, RingsDivider, StarField } from "@/components/ui/Ornaments";
import { film } from "@/content/film";
import { site } from "@/content/site";
import { dotDate } from "@/lib/dates";
import type { PhotoItem } from "@/content/types";
import { useAdvance } from "@/lib/steps";

type Frame = { kind: "title" } | { kind: "photo"; photo: PhotoItem; i: number } | { kind: "end" };
const TITLE_S = 4.5, END_S = 7, FADE_S = 1.2, VOLUME = 0.9;

export function filmFrames(): { frames: Frame[]; durations: number[]; total: number } {
  const frames: Frame[] = [{ kind: "title" }, ...film.photos.map((photo, i) => ({ kind: "photo" as const, photo, i })), { kind: "end" }];
  const durations = frames.map((f) => (f.kind === "title" ? TITLE_S : f.kind === "end" ? END_S : film.secondsPerPhoto));
  return { frames, durations, total: durations.reduce((a, b) => a + b, 0) };
}

// Each photo drifts a different way: slow push-ins and pans, like a documentary.
const MOVES = [
  { from: { scale: 1, x: "-2%", y: "0%" }, to: { scale: 1.08, x: "2%", y: "-1%" } },
  { from: { scale: 1.08, x: "1%", y: "1%" }, to: { scale: 1, x: "-1%", y: "0%" } },
  { from: { scale: 1.02, x: "2%", y: "-1%" }, to: { scale: 1.1, x: "-2%", y: "1%" } },
  { from: { scale: 1.1, x: "0%", y: "-2%" }, to: { scale: 1.02, x: "0%", y: "2%" } },
];

export default function FilmPlayer({ onClose }: { onClose: () => void }) {
  const reduce = useReducedMotion();
  const { frames, durations, total } = useMemo(filmFrames, []);
  const starts = useMemo(() => durations.reduce<number[]>((acc, d, i) => (acc.push(i ? acc[i - 1] + durations[i - 1] : 0), acc), []), [durations]);

  const [t, setT] = useState(0);            // seconds into the film
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [noSong, setNoSong] = useState(false);
  const advance = useAdvance();
  // close the film, then (once Back-handling has settled) go to the next chapter
  const carryOn = () => { window.addEventListener("popstate", () => setTimeout(advance, 0), { once: true }); onClose(); };
  const audio = useRef<HTMLAudioElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const done = t >= total;
  const idx = Math.min(frames.length - 1, starts.findLastIndex((s) => t >= s));
  const frame = frames[idx];

  // clock
  useEffect(() => {
    if (!playing || done) return;
    let last = performance.now(), raf = 0;
    const tick = (now: number) => { const dt = (now - last) / 1000; last = now; setT((v) => Math.min(total, v + dt)); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, done, total]);

  // music: started from the user's tap, faded in at the start and out at the end
  useEffect(() => {
    const a = new Audio(mediaUrl(film.song.src));
    a.preload = "auto"; a.volume = 0; a.currentTime = film.song.startAt;
    a.addEventListener("error", () => setNoSong(true));
    audio.current = a;
    a.play().catch(() => {});          // no song file yet → a silent film, nothing breaks
    return () => { a.pause(); a.src = ""; audio.current = null; };
  }, []);
  useEffect(() => {
    const a = audio.current; if (!a) return;
    if (playing && !done) a.play().catch(() => {}); else if (!done) a.pause();
  }, [playing, done]);
  useEffect(() => {
    const a = audio.current; if (!a) return;
    const fadeIn = Math.min(1, t / 2.5), fadeOut = Math.min(1, Math.max(0, (total - t) / 4));
    a.volume = muted ? 0 : VOLUME * Math.min(fadeIn, fadeOut);
    if (done) a.pause();
  }, [t, total, muted, done]);

  // keep the page still, focus the close button, keyboard shortcuts
  useEffect(() => {
    const prev = document.documentElement.style.overflow, prevFocus = document.activeElement as HTMLElement | null;
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); if (e.key === " ") { e.preventDefault(); setPlaying((p) => !p); } };
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("keydown", key); document.documentElement.style.overflow = prev; prevFocus?.focus(); };
  }, [onClose]);

  const replay = useCallback(() => {
    setT(0); setPlaying(true);
    const a = audio.current; if (a) { a.currentTime = film.song.startAt; a.play().catch(() => {}); }
  }, []);

  const dur = durations[idx];
  const move = MOVES[(frame.kind === "photo" ? frame.i : 0) % MOVES.length];

  return (
    <motion.div role="dialog" aria-modal="true" aria-label="Our film" className="velvet fixed inset-0 z-[60] flex flex-col overflow-hidden text-ivory"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
      <div aria-hidden className="sheen absolute inset-0" />

      {/* the frames */}
      <div className="absolute inset-0" onClick={() => !done && setPlaying((p) => !p)}>
        <AnimatePresence initial={false}>
          <motion.div key={idx} className="absolute inset-0 flex flex-col items-center justify-center px-6"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: FADE_S, ease: "easeInOut" }}>

            {frame.kind === "title" && (
              <div className="relative flex flex-col items-center text-center">
                <GoldLattice opacity={0.08} fade="radial-gradient(circle, #000 20%, transparent 70%)" />
                <Moon className="size-20" />
                <p className="eyebrow mt-6 !text-gold">{dotDate(site.weddingDate)} — {dotDate(site.anniversaryDate)}</p>
                <h2 className="display mt-3 text-[2.8rem] leading-none">Our <em className="foil-text">Little</em> World</h2>
                <p className="display mt-3 text-xl italic text-ivory/85">{film.subtitle}</p>
              </div>
            )}

            {frame.kind === "photo" && (
              <>
                {/* soft, blurred copy of the photo behind the print */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img aria-hidden alt="" src={mediaUrl(frame.photo.src)} onError={(e) => (e.currentTarget.style.display = "none")}
                  className="absolute inset-0 size-full scale-110 object-cover opacity-35 blur-2xl" />
                <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgb(46_18_32/.75))]" />
                <motion.div className="relative w-[min(84vw,28rem,calc(62dvh*var(--r)))]" style={{ ["--r" as string]: ratioNum(frame.photo.ratio) }}
                  initial={reduce ? false : move.from} animate={reduce ? undefined : move.to} transition={{ duration: dur + FADE_S, ease: "linear" }}>
                  <Photo photo={frame.photo} className="print rounded-sm" />
                </motion.div>
                {frame.photo.caption && (
                  <motion.p className="display relative mt-8 max-w-xs text-center text-[1.35rem] italic text-ivory/90 text-balance"
                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 1 }}>
                    {frame.photo.caption}
                  </motion.p>
                )}
              </>
            )}

            {frame.kind === "end" && (
              <div className="relative flex flex-col items-center text-center">
                <StarField twinkle={false} stars={[{ top: "-30%", left: "-20%", size: 10 }, { top: "-10%", left: "110%", size: 12 }, { top: "120%", left: "-8%", size: 7, o: 0.7 }, { top: "-45%", left: "70%", size: 6, o: 0.6 }]} />
                <Moon className="size-16" />
                <p className="display mt-6 max-w-xs text-[2.2rem] italic leading-tight">{film.endLine}</p>
                <div className="mt-5"><RingsDivider /></div>
                <p className="mt-4 text-[11px] uppercase tracking-[0.28em] text-rose">{site.closing.signature}</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* top controls */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-[max(1rem,env(safe-area-inset-top))]">
        <button type="button" onClick={() => setMuted((m) => !m)} aria-label={muted ? "Unmute" : "Mute"} className="grid size-11 place-items-center rounded-full bg-white/10 backdrop-blur-sm">
          {muted ? <VolumeX aria-hidden className="size-5" strokeWidth={1.6} /> : <Volume2 aria-hidden className="size-5" strokeWidth={1.6} />}
        </button>
        <div className="flex items-center gap-2">
          <button type="button" onClick={carryOn} className="flex h-11 items-center gap-1.5 rounded-full bg-white/10 px-4 text-[13px] font-medium backdrop-blur-sm">
            Skip <ArrowRight aria-hidden className="size-4" />
          </button>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close film" className="grid size-11 place-items-center rounded-full bg-white/10 backdrop-blur-sm">
            <X aria-hidden className="size-5" strokeWidth={1.6} />
          </button>
        </div>
      </div>

      {/* paused / finished overlay */}
      <AnimatePresence>
        {(!playing || done) && (
          <motion.div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {done ? (
              <div className="pointer-events-auto mt-[22rem] flex items-center gap-3">
                <button type="button" onClick={replay} aria-label="Watch again"
                  className="flex min-h-12 items-center gap-2 rounded-full border border-gold/70 px-5 text-[14px] font-semibold text-ivory">
                  <RotateCcw aria-hidden className="size-4" /> Again
                </button>
                <button type="button" onClick={carryOn} aria-label="Continue"
                  className="foil flex min-h-12 items-center gap-2 rounded-full px-6 text-[14px] font-semibold text-burgundy shadow-[0_16px_32px_-14px_rgb(20_6_14/.85)]">
                  Continue <ArrowRight aria-hidden className="size-4" />
                </button>
              </div>
            ) : (
              <button type="button" onClick={() => setPlaying(true)} aria-label="Play"
                className="foil pointer-events-auto grid size-16 place-items-center rounded-full text-burgundy shadow-[0_16px_32px_-14px_rgb(20_6_14/.85)]">
                <Play aria-hidden className="ml-1 size-6 fill-current" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* bottom: song credit + progress */}
      <div className="relative z-10 mt-auto px-5 pb-[max(1.1rem,env(safe-area-inset-bottom))]">
        <div className="mb-3 flex items-center justify-between text-[12px] text-ivory/75">
          <span className="truncate">{noSong ? "♪ Song not added yet" : `♪ ${film.song.title} · ${film.song.artist}`}</span>
          <button type="button" onClick={() => (done ? replay() : setPlaying((p) => !p))} aria-label={playing && !done ? "Pause" : "Play"} className="-mr-2 grid size-11 shrink-0 place-items-center">
            {playing && !done ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
          </button>
        </div>
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/15">
          <div className="foil h-full" style={{ width: `${(t / total) * 100}%` }} />
        </div>
      </div>
    </motion.div>
  );
}

function ratioNum(r: PhotoItem["ratio"]) {
  const [a, b] = (r ?? "4/5").split("/").map(Number);
  return a / b;
}

export const filmLength = () => filmFrames().total;
