"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { ArrowRight, ChevronLeft, Clapperboard, Images, LayoutGrid, MailOpen, MessageCircleHeart, Milestone, MoonStar, RotateCcw, Sparkles, X } from "lucide-react";
import Welcome from "./Welcome";
import Ambient from "./ui/Ambient";
import JourneyPage from "./sections/Journey";
import Letter from "./sections/Letter";
import Messages from "./sections/Messages";
import Gallery from "./sections/Gallery";
import Film from "./sections/Film";
import Dua from "./sections/Dua";
import Closing from "./sections/Closing";
import { timeline } from "@/content/timeline";
import { useBackToClose } from "@/lib/useBackToClose";
import { StepContext, type Step } from "@/lib/steps";

type Tone = "light" | "dark";
type Screen = { key: string; chapter: number; tone: Tone; next: string; render: () => React.ReactNode };

const CHAPTERS = [
  { n: "I", label: "Our journey", Icon: Milestone },
  { n: "II", label: "A letter for you", Icon: MailOpen },
  { n: "III", label: "Little things", Icon: MessageCircleHeart },
  { n: "IV", label: "Family moments", Icon: Images },
  { n: "V", label: "Our film", Icon: Clapperboard },
  { n: "VI", label: "One prayer", Icon: MoonStar },
  { n: "", label: "Happy anniversary", Icon: Sparkles },
];

function buildScreens(): Screen[] {
  const journey: Screen[] = timeline.map((_, i) => ({
    key: `journey-${i}`, chapter: 0, tone: "light",
    next: i < timeline.length - 1 ? "Next memory" : "A letter for you",
    render: () => <JourneyPage index={i} />,
  }));
  return [
    ...journey,
    { key: "letter", chapter: 1, tone: "dark", next: "Little things", render: () => <Letter /> },
    { key: "words", chapter: 2, tone: "light", next: "Family moments", render: () => <Messages /> },
    { key: "family", chapter: 3, tone: "light", next: "Our film", render: () => <Gallery /> },
    { key: "film", chapter: 4, tone: "dark", next: "One prayer", render: () => <Film /> },
    { key: "dua", chapter: 5, tone: "light", next: "One last thing", render: () => <Dua /> },
    { key: "closing", chapter: 6, tone: "dark", next: "", render: () => <Closing /> },
  ];
}

export default function Experience() {
  const screens = useMemo(buildScreens, []);
  const reduce = useReducedMotion();
  const [opened, setOpened] = useState(false);
  const [[i, dir], setPos] = useState<[number, number]>([0, 1]);
  const [menu, setMenu] = useState(false);
  const closeMenu = useCallback(() => setMenu(false), []);
  useBackToClose(menu, closeMenu);

  // The app never scrolls as a page: each screen scrolls on its own, only if it has to.
  useEffect(() => {
    const el = document.documentElement;
    el.style.overflow = "hidden";
    return () => { el.style.overflow = ""; };
  }, []);

  // Every screen is a history entry, so the phone's Back button goes to the previous screen.
  useEffect(() => {
    const onPop = (e: PopStateEvent) => {
      const s = e.state?.s;
      if (typeof s !== "number") { setOpened(false); return; }
      setOpened(true);
      setPos(([cur]) => (s === cur ? [cur, 1] : [s, s > cur ? 1 : -1]));
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const open = () => { history.pushState({ s: 0 }, ""); setPos([0, 1]); setOpened(true); };
  const go = useCallback((to: number) => {
    if (to < 0 || to >= screens.length || to === i) return;
    history.pushState({ s: to }, "");
    setPos([to, to > i ? 1 : -1]);
  }, [i, screens.length]);
  const back = () => history.back();
  // From the chapters menu: the menu's own history entry becomes the new screen's entry.
  const jump = (to: number) => {
    if (to === i) { history.back(); return; }
    history.replaceState({ s: to }, "");
    setPos([to, to > i ? 1 : -1]);
    setMenu(false);
  };

  const s = screens[i];

  // Each screen can say "open me first" (letter, cards, film, ameen). Next does that before moving on.
  const [steps, setSteps] = useState<Record<string, Step | null>>({});
  const goRef = useRef(go); goRef.current = go;
  const iRef = useRef(i); iRef.current = i;
  const ctxs = useRef<Record<string, { set: (st: Step | null) => void; advance: () => void }>>({});
  const ctxFor = (key: string) => (ctxs.current[key] ??= {
    set: (st) => setSteps((m) => (m[key] === st ? m : { ...m, [key]: st })),
    advance: () => goRef.current(iRef.current + 1),
  });
  const step = steps[s.key] ?? null;
  const dark = s.tone === "dark";
  const last = i === screens.length - 1;
  const firstOf = (c: number) => screens.findIndex((x) => x.chapter === c);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const dx = info.offset.x, v = info.velocity.x;
    if (dx < -70 || v < -500) go(i + 1);
    else if ((dx > 70 || v > 500) && i > 0) back();
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{!opened && <Welcome key="welcome" onOpen={open} />}</AnimatePresence>

      {/* petals, gold dust, fireflies and tap hearts: above the screens, below the lightbox and film */}
      <div className="pointer-events-none fixed inset-0 z-[45]"><Ambient dark={!opened || dark} /></div>

      {opened && (
        <main className="fixed inset-0 overflow-hidden bg-burgundy">
          {/* screens */}
          <AnimatePresence initial={false} custom={dir}>
            <motion.div
              key={s.key} custom={dir}
              variants={{
                enter: (d: number) => ({ x: reduce ? 0 : `${d * 100}%`, opacity: reduce ? 0 : 1 }),
                center: { x: 0, opacity: 1 },
                exit: (d: number) => ({ x: reduce ? 0 : `${d * -28}%`, opacity: reduce ? 0 : 0.4 }),
              }}
              initial="enter" animate="center" exit="exit"
              transition={{ x: { type: "spring", stiffness: 260, damping: 32 }, opacity: { duration: 0.35 } }}
              drag={reduce ? false : "x"} dragDirectionLock dragConstraints={{ left: 0, right: 0 }} dragElastic={0.18}
              onDragEnd={onDragEnd}
              className="absolute inset-0 overflow-y-auto overscroll-contain shadow-[-20px_0_40px_-20px_rgb(20_6_14/.6)]"
            >
              <StepContext.Provider value={ctxFor(s.key)}>{s.render()}</StepContext.Provider>
            </motion.div>
          </AnimatePresence>

          {/* top bar: back · progress · chapters */}
          <header className={`absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-3 px-3 pb-2 pt-[max(0.6rem,env(safe-area-inset-top))] backdrop-blur-md transition-colors duration-500 ${dark ? "bg-night/55 text-ivory" : "bg-paper/75 text-plum"}`}>
            <button type="button" onClick={back} aria-label="Back" className="grid size-11 place-items-center rounded-full active:bg-black/10">
              <ChevronLeft aria-hidden className="size-6" strokeWidth={1.6} />
            </button>
            <div aria-label={`Screen ${i + 1} of ${screens.length}`} className="flex min-w-0 flex-1 items-center justify-center gap-1.5">
              {screens.map((x, k) => (
                <span key={x.key} aria-hidden className={`h-[3px] rounded-full transition-all duration-500 ${k === i ? "w-5 bg-gold" : k < i ? "w-1.5 bg-gold/70" : `w-1.5 ${dark ? "bg-ivory/25" : "bg-plum/20"}`}`} />
              ))}
            </div>
            <button type="button" onClick={() => setMenu(true)} aria-label="Chapters" className="grid size-11 place-items-center rounded-full active:bg-black/10">
              <LayoutGrid aria-hidden className="size-5" strokeWidth={1.6} />
            </button>
          </header>

          {/* bottom: next */}
          <footer className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex justify-center px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-10" style={{ background: dark ? "linear-gradient(transparent, rgb(46 18 32 / .85))" : "linear-gradient(transparent, rgb(255 251 248 / .92))" }}>
            <motion.button
              key={s.key} type="button" whileTap={{ scale: 0.97 }}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
              onClick={() => (step ? step.run() : go(last ? 0 : i + 1))}
              className={`pointer-events-auto flex min-h-12 w-full max-w-sm items-center justify-between gap-3 rounded-full px-6 text-[15px] font-semibold shadow-[0_14px_30px_-14px_rgb(46_18_32/.8)] ${dark ? "foil text-burgundy" : "bg-[radial-gradient(120%_160%_at_30%_0%,#793D55,#4A1F32_70%)] text-ivory ring-1 ring-gold/50"}`}
            >
              <span className="text-[12px] font-medium uppercase tracking-[0.18em] opacity-75">{step ? "First" : last ? "" : "Next"}</span>
              <span className="flex items-center gap-2">
                {step ? <>{step.label} <ArrowRight aria-hidden className="size-4" /></> : last ? <><RotateCcw aria-hidden className="size-4" /> From the beginning</> : <>{s.next} <ArrowRight aria-hidden className="size-4" /></>}
              </span>
            </motion.button>
          </footer>

          {/* chapters menu */}
          <AnimatePresence>
            {menu && (
              <motion.div key="menu" className="fixed inset-0 z-40 flex items-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <button type="button" aria-label="Close" className="absolute inset-0 bg-night/60" onClick={() => history.back()} />
                <motion.nav aria-label="Chapters" className="paper relative w-full rounded-t-[1.75rem] border-t border-gold/70 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5"
                  initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", stiffness: 320, damping: 34 }}>
                  <div className="mb-3 flex items-center justify-between">
                    <p className="eyebrow">Chapters</p>
                    <button type="button" onClick={() => history.back()} aria-label="Close chapters" className="grid size-10 place-items-center rounded-full text-plum"><X aria-hidden className="size-5" /></button>
                  </div>
                  <ul className="space-y-1.5">
                    {CHAPTERS.map(({ n, label, Icon }, c) => {
                      const on = s.chapter === c;
                      return (
                        <li key={label}>
                          <button type="button"
                            onClick={() => jump(firstOf(c))}
                            className={`flex w-full items-center gap-4 rounded-2xl px-4 py-3 text-left ${on ? "bg-[radial-gradient(120%_160%_at_30%_0%,#793D55,#4A1F32_70%)] text-ivory" : "text-burgundy active:bg-blush"}`}>
                            <Icon aria-hidden className={`size-5 shrink-0 ${on ? "text-gold" : "text-plum"}`} strokeWidth={1.6} />
                            <span className="display flex-1 text-[1.3rem]">{label}</span>
                            <span className={`display text-sm ${on ? "text-gold" : "text-goldink"}`}>{n}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </motion.nav>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      )}
    </MotionConfig>
  );
}
