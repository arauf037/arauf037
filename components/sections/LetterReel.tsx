"use client";
import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState, type RefObject } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { mediaUrl } from "@/components/ui/Photo";
import { letter } from "@/content/letter";
import { letterLines, splitWords, type VoiceTimings } from "@/lib/letterWords";
import { useBackToClose } from "@/lib/useBackToClose";

/**
 * The letter as a reel: your Kashmir footage in a December-night grade, warm bokeh and light leaks drifting over it,
 * and the letter appearing phrase by phrase, each word lighting up as your voice says it. Then it melts into the paper letter.
 * With no voice recording yet, it runs at a calm reading pace. Under it all, a very soft music bed (letter-music.mp3).
 */

export type ReelHandle = { start: (hasVoice: boolean) => void };
type Voice = { audio: RefObject<HTMLAudioElement | null>; times: RefObject<VoiceTimings | null> };

const LINES = letterLines(letter);
const WORDS = LINES.flatMap((line, li) => splitWords(line).map((w, k, a) => ({ w, li, last: k === a.length - 1 })));
const letters = (w: string) => [...w.replace(/[^\p{L}\p{N}]/gu, "")].length;
const breaks = (x: (typeof WORDS)[number]) => x.last || /[۔.!?؟،,:]$/.test(x.w);

// one screen per sentence (so a thought is never cut in half); only a very long sentence is split, at its middle comma
const SENT_END = /[۔.!?؟]$/;
const PHRASES: number[][] = (() => {
  const sentences: number[][] = []; let cur: number[] = [];
  const sigLead = LINES.length - 2;   // "ہمیشہ تمہارا،" stays with the name below it
  WORDS.forEach((x, i) => {
    cur.push(i);
    const end = (x.last && x.li !== sigLead) || SENT_END.test(x.w.replace(/[^\p{L}\p{N}\p{P}]/gu, ""));
    if (end) {
      // a line that is only an emoji (❤️) joins the sentence before it
      if (sentences.length && !cur.some((wi) => letters(WORDS[wi].w))) sentences[sentences.length - 1].push(...cur);
      else sentences.push(cur);
      cur = [];
    }
  });
  if (cur.length) sentences.push(cur);
  const out: number[][] = [];
  const split = (s: number[]) => {
    if (s.length <= 18) { out.push(s); return; }
    const commas = s.map((wi, k) => (/[،,]$/.test(WORDS[wi].w) ? k : -1)).filter((k) => k > 3 && k < s.length - 4);
    const mid = s.length / 2;
    const at = commas.length ? commas.reduce((a, b) => (Math.abs(b - mid) < Math.abs(a - mid) ? b : a)) : Math.floor(mid) - 1;
    split(s.slice(0, at + 1)); split(s.slice(at + 1));
  };
  sentences.forEach(split);
  return out;
})();
const PHRASE_OF = PHRASES.reduce<number[]>((acc, p, pi) => { p.forEach((i) => (acc[i] = pi)); return acc; }, []);

// a calm reading pace, used until your recording is added
const PACE: [number, number][] = (() => {
  let t = 1.4; const out: [number, number][] = [];
  WORDS.forEach((x) => {
    const d = letters(x.w) ? 0.07 * letters(x.w) + 0.2 : 0.15;
    out.push([t, t + d]); t += d + 0.06;
    if (x.last) t += 1.0; else if (breaks(x)) t += 0.6;
  });
  return out;
})();

const BOKEH = Array.from({ length: 11 }, (_, i) => ({
  x: (i * 37) % 100, y: (i * 53) % 100, s: 16 + ((i * 29) % 44), d: 14 + ((i * 7) % 12), delay: -((i * 3.1) % 14),
  c: ["255 214 160", "255 182 196", "255 236 205", "247 168 184"][i % 4], o: 0.08 + ((i * 13) % 18) / 100,
}));

const LetterReel = forwardRef<ReelHandle, { active: boolean; voice: Voice; onEnd: (skipped: boolean) => void }>(function LetterReel({ active, voice, onEnd }, ref) {
  const video = useRef<HTMLVideoElement>(null);
  const song = useRef<HTMLAudioElement | null>(null);
  const t0 = useRef(0);
  const usingVoice = useRef(false);
  const [mounted, setMounted] = useState(false);
  const [word, setWord] = useState(-1);
  const [leaving, setLeaving] = useState(false);
  const ended = useRef(false);
  useEffect(() => setMounted(true), []);

  useImperativeHandle(ref, () => ({
    // called inside her tap, so video and sound may start
    start(hasVoice) {
      ended.current = false; setLeaving(false); setWord(-1);
      usingVoice.current = hasVoice; t0.current = performance.now();
      const v = video.current;
      if (v) { v.currentTime = 0; v.play().catch(() => {}); }
      // soft background music: barely there under your voice, a little more present without it
      const a = new Audio(mediaUrl("letter-music.mp3"));
      a.loop = true; a.volume = 0; a.play().catch(() => {}); song.current = a;
      const target = hasVoice ? 0.14 : 0.4;
      const rise = setInterval(() => { a.volume = Math.min(target, a.volume + target / 25); if (a.volume >= target) clearInterval(rise); }, 80);
    },
  }), []);

  const timings = () => (usingVoice.current && voice.times.current?.words?.length ? voice.times.current.words : PACE);
  const now = () => (usingVoice.current && voice.audio.current ? voice.audio.current.currentTime : (performance.now() - t0.current) / 1000);

  const finish = (skipped: boolean) => {
    if (ended.current) return; ended.current = true;
    setLeaving(true);
    const a = song.current; song.current = null;
    if (a) { const fade = setInterval(() => { a.volume = Math.max(0, a.volume - 0.05); if (a.volume <= 0.01) { a.pause(); clearInterval(fade); } }, 80); }
    setTimeout(() => { video.current?.pause(); setLeaving(false); onEnd(skipped); }, 1400);
  };

  // follow the clock (your voice, or the reading pace)
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const tick = () => {
      const w = timings(), t = now();
      let lo = 0, hi = w.length - 1, i = -1;
      while (lo <= hi) { const m = (lo + hi) >> 1; if (w[m][0] <= t) { i = m; lo = m + 1; } else hi = m - 1; }
      setWord((p) => (p === i ? p : i));
      if (t > w[w.length - 1][1] + 3) finish(false);
      else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  useBackToClose(active && !leaving, () => finish(true));
  useEffect(() => () => { song.current?.pause(); }, []);

  const phrase = word < 0 ? -1 : PHRASE_OF[word];
  const show = active || leaving;
  const progress = useMemo(() => (word < 0 ? 0 : (word + 1) / WORDS.length), [word]);
  if (!mounted) return null;

  return createPortal(
    <div aria-hidden={!show} className={`fixed inset-0 z-[60] overflow-hidden bg-night transition-opacity duration-[1400ms] ${show && !leaving ? "opacity-100" : "pointer-events-none opacity-0"}`}
      style={{ visibility: show ? "visible" : "hidden" }}>
      <video ref={video} src={mediaUrl("letter-reel.mp4")} muted playsInline loop preload="auto"
        className="absolute inset-0 size-full scale-[1.02] object-cover" />
      <div className="reel-shade absolute inset-0" />
      <div className="reel-leak absolute inset-0" />
      {BOKEH.map((b, i) => (
        <span key={i} className="reel-bokeh" style={{ left: `${b.x}%`, top: `${b.y}%`, width: b.s, height: b.s, animationDuration: `${b.d}s`, animationDelay: `${b.delay}s`,
          background: `radial-gradient(circle, rgb(${b.c} / ${b.o + 0.18}) 0%, rgb(${b.c} / ${b.o}) 45%, transparent 70%)` }} />
      ))}

      {/* the phrase being spoken */}
      <div lang="ur" dir="rtl" className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-7 text-center">
        <AnimatePresence mode="wait">
          {phrase >= 0 && (
            <motion.p key={phrase} className={`urdu reel-text mx-auto max-w-md text-balance ${PHRASES[phrase].length <= 6 ? "text-[2.15rem] leading-[2.1]" : PHRASES[phrase].length <= 12 ? "text-[1.75rem] leading-[2.05]" : "text-[1.45rem] leading-[2.1]"}`}
              initial={{ opacity: 0, y: 18, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -16, filter: "blur(6px)" }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
              {PHRASES[phrase].map((wi, k) => (
                <span key={wi} className={`reel-w ${wi < word ? "is-said" : wi === word ? "is-now" : ""}`}>{WORDS[wi].w}{k < PHRASES[phrase].length - 1 ? " " : ""}</span>
              ))}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div className="absolute inset-x-10 bottom-[max(2rem,env(safe-area-inset-bottom))] h-px bg-ivory/15">
        <div className="h-full bg-gold/80 transition-[width] duration-500" style={{ width: `${progress * 100}%` }} />
      </div>
      <button type="button" onClick={() => finish(true)}
        className="absolute right-3 top-[max(0.75rem,env(safe-area-inset-top))] min-h-11 rounded-full px-4 text-[13px] text-ivory/70 active:bg-white/10">
        Skip ›
      </button>
    </div>,
    document.body,
  );
});

export default LetterReel;
