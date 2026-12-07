"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Milestone, MailOpen, MessageCircleHeart, Images, Plane } from "lucide-react";

const ITEMS = [
  { id: "journey", label: "Journey", Icon: Milestone },
  { id: "letter", label: "Letter", Icon: MailOpen },
  { id: "words", label: "Words", Icon: MessageCircleHeart },
  { id: "family", label: "Family", Icon: Images },
  { id: "next", label: "Next", Icon: Plane },
] as const;

/** Discreet floating indicator: icons only, the active one expands to show its name. */
export default function Nav({ visible }: { visible: boolean }) {
  const [active, setActive] = useState<string>("journey");
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!visible) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ITEMS.forEach(({ id }) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [visible]);

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          aria-label="Sections"
          className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-[max(0.9rem,env(safe-area-inset-bottom))]"
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.7, delay: 0.5 }}
        >
          <ul className="pointer-events-auto flex items-center gap-1 rounded-full border border-gold/50 bg-paper/90 p-1.5 shadow-soft backdrop-blur-md">
            {ITEMS.map(({ id, label, Icon }) => {
              const on = active === id;
              return (
                <li key={id}>
                  <button
                    type="button" onClick={() => go(id)} aria-label={label} aria-current={on ? "true" : undefined}
                    className={`relative flex h-11 min-w-11 items-center justify-center gap-2 rounded-full px-3 text-[13px] font-medium transition-colors ${on ? "text-ivory" : "text-plum"}`}
                  >
                    {on && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-burgundy" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
                    <Icon aria-hidden className={`relative size-[18px] ${on ? "text-gold" : ""}`} strokeWidth={1.6} />
                    {on && <span className="relative">{label}</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
