"use client";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import { GoldLattice, Sprig, WaxSeal } from "@/components/ui/Ornaments";
import { letter } from "@/content/letter";
import { usePendingStep } from "@/lib/steps";
import { mediaUrl } from "@/components/ui/Photo";
import { letterLines, splitWords, type VoiceTimings } from "@/lib/letterWords";
import LetterReel, { type ReelHandle } from "./LetterReel";

const ease = [0.22, 1, 0.36, 1] as const;

// every word of the letter, numbered in reading order (matches private/media/letter-voice.json)
const LINES = letterLines(letter);
const OFFSETS = LINES.reduce<number[]>((acc, l, i) => [...acc, i ? acc[i - 1] + splitWords(LINES[i - 1]).length : 0], []);
const lineOf = (text: string | undefined) => (text ? LINES.indexOf(text) : -1);

/**
 * Your recorded voice reads the letter as soon as it opens (opening is her tap, so the phone allows sound),
 * and the word being spoken glows. Tap any word to hear it from there. Silent if no recording has been added.
 */
function useVoice() {
  const follow = useRef(true);   // off while the reel is showing
  const audio = useRef<HTMLAudioElement | null>(null);
  const times = useRef<VoiceTimings | null>(null);
  const [word, setWord] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const lastTouch = useRef(0);

  useEffect(() => {
    let alive = true;
    fetch(mediaUrl("letter-voice.json")).then((r) => (r.ok ? r.json() : null)).then((t: VoiceTimings | null) => {
      if (!alive || !t?.words?.length) return;
      times.current = t;
      const a = new Audio(mediaUrl("letter-voice.mp3"));
      a.preload = "auto";
      a.addEventListener("play", () => setPlaying(true));
      a.addEventListener("pause", () => setPlaying(false));
      a.addEventListener("ended", () => { setPlaying(false); setWord(-1); });
      audio.current = a;
    }).catch(() => {});
    const onVis = () => { if (document.hidden) audio.current?.pause(); };
    const onTouch = () => { lastTouch.current = Date.now(); };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("wheel", onTouch, { passive: true });
    return () => {
      alive = false; audio.current?.pause(); audio.current = null;
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("touchmove", onTouch); window.removeEventListener("wheel", onTouch);
    };
  }, []);

  // follow the voice: which word is being spoken right now
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const tick = () => {
      const a = audio.current, w = times.current?.words;
      if (a && w) {
        const t = a.currentTime;
        let lo = 0, hi = w.length - 1, i = -1;
        while (lo <= hi) { const m = (lo + hi) >> 1; if (w[m][0] <= t) { i = m; lo = m + 1; } else hi = m - 1; }
        setWord((prev) => (prev === i ? prev : i));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  // keep the spoken line in view, unless she's scrolling herself
  useEffect(() => {
    if (!playing || word < 0 || !follow.current || Date.now() - lastTouch.current < 2500) return;
    const el = document.querySelector<HTMLElement>(`[data-w="${word}"]`);
    if (!el) return;
    const r = el.getBoundingClientRect(), h = window.innerHeight;
    if (r.top < h * 0.22 || r.bottom > h * 0.68) el.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [word, playing]);

  const play = useCallback((from = 0) => {
    const a = audio.current; if (!a) return;
    a.currentTime = from; a.play().catch(() => {});
  }, []);
  const stop = useCallback(() => { audio.current?.pause(); setWord(-1); }, []);
  const seekTo = useCallback((i: number) => { const w = times.current?.words[i]; if (w) play(Math.max(0, w[0] - 0.05)); }, [play]);
  return { word, active: playing || word >= 0, play, stop, seekTo, audio, times, follow };
}

/** One line of the letter, word by word, so the spoken word can glow. */
function Words({ line, voice }: { line: number; voice: ReturnType<typeof useVoice> }) {
  const ws = splitWords(LINES[line]), base = OFFSETS[line];
  return (
    <>
      {ws.map((w, k) => {
        const i = base + k;
        const cls = !voice.active ? "" : i < voice.word ? "voice-done" : i === voice.word ? "voice-now" : "voice-todo";
        return <Fragment key={k}><span data-w={i} className={`voice-w ${cls}`}>{w}</span>{k < ws.length - 1 ? " " : ""}</Fragment>;
      })}
    </>
  );
}

export default function Letter() {
  const [open, setOpen] = useState(false);
  const voice = useVoice();
  const reel = useRef<ReelHandle>(null);
  const [reeling, setReeling] = useState(false);
  // opening is her tap: start the video and your voice right here, inside the tap, so the phone allows sound
  const openLetter = () => {
    setOpen(true); setReeling(true); voice.follow.current = false;
    reel.current?.start(!!voice.audio.current);
    voice.play(0);
  };
  const endReel = (skipped: boolean) => {
    setReeling(false); voice.follow.current = true;
    if (skipped) voice.stop();
  };
  const fold = () => { voice.stop(); setOpen(false); };
  usePendingStep(open ? null : { label: "Open the letter", run: openLetter });
  return (
    <section id="letter" aria-labelledby="letter-title" className="velvet relative min-h-full overflow-hidden pt-20 pb-28">
      <LetterReel ref={reel} active={reeling} voice={voice} onEnd={endReel} />
      <div aria-hidden className="sheen absolute inset-0" />
      <GoldLattice opacity={0.075} fade="linear-gradient(#000, rgb(0 0 0 / .4) 40%, transparent 75%)" />
      <div className="shell relative">
        <SectionHeader id="letter-title" tone="dark" eyebrow="Chapter II · A few words" title="Something I wanted" accent="to tell you" />

        <AnimatePresence mode="wait" initial={false}>
          {!open ? (
            /* the sealed envelope */
            <motion.button
              key="sealed" type="button" onClick={openLetter} aria-label={`${letter.openLabel}. ${letter.openHint}`}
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
                onClick={(e) => { const el = (e.target as HTMLElement).closest<HTMLElement>("[data-w]"); if (el) voice.seekTo(Number(el.dataset.w)); }}
                className="paper relative rounded-2xl border border-gold/80 px-7 pb-8 pt-11 shadow-[var(--shadow-lift)] sm:px-12 sm:pb-12 sm:pt-14">
                <Sprig className="absolute left-2 top-2 size-11 opacity-80" color="#C9A274" />
                <Sprig className="absolute bottom-2 left-2 size-11 -scale-y-100 opacity-80" color="#C9A274" />
                <p dir="ltr" lang="en" className="relative text-right text-[11px] uppercase tracking-[0.22em] text-goldink">{letter.date}</p>
                {letter.to && (
                  <Reveal y={10} className="relative mt-4">
                    <p className="urdu text-[1.7rem] text-burgundy sm:text-[1.9rem]"><Words line={lineOf(letter.to)} voice={voice} /></p>
                  </Reveal>
                )}
                {letter.greeting && (
                  <Reveal y={10} className="relative mt-4">
                    <p className="urdu text-[1.4rem] text-plum sm:text-[1.6rem]"><Words line={lineOf(letter.greeting)} voice={voice} /></p>
                  </Reveal>
                )}
                <div className="relative mt-4 space-y-5">
                  {letter.paragraphs.map((_, i) => (
                    <Reveal key={i} delay={0.15 * i} y={10}>
                      <p className="urdu text-[1.15rem] text-burgundy sm:text-[1.3rem]"><Words line={OFFSETS.length - letter.paragraphs.length - 2 + i} voice={voice} /></p>
                    </Reveal>
                  ))}
                </div>
                <Reveal delay={0.5} y={8} className="relative mt-8">
                  <div aria-hidden className="mb-3 ms-0 h-px w-16 bg-[linear-gradient(90deg,transparent,#D9B68C)]" />
                  <p className="urdu text-base text-plum"><Words line={LINES.length - 2} voice={voice} /></p>
                  <p className="urdu text-2xl text-plum"><Words line={LINES.length - 1} voice={voice} /></p>
                </Reveal>
              </article>
            </motion.div>
          )}
        </AnimatePresence>

        {open && (
          <button type="button" onClick={fold} className="mx-auto mt-6 block min-h-11 px-4 text-[13px] text-gold underline underline-offset-4">
            Fold the letter
          </button>
        )}
      </div>
    </section>
  );
}
