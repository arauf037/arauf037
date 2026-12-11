"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { RingsDivider } from "@/components/ui/Ornaments";
import HeartLock from "@/components/fx/HeartLock";
import { site } from "@/content/site";

export default function UnlockForm() {
  const u = site.unlock;
  const router = useRouter();
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [lock, setLock] = useState<"idle" | "wrong" | "open">("idle");
  const [hearts, setHearts] = useState<{ id: number; x: number; dx: number }[]>([]);
  const hid = useRef(0);

  // a tiny heart floats up from the field with each letter typed
  function type(v: string) {
    if (v.length > pw.length) {
      const h = { id: ++hid.current, x: 30 + Math.random() * 40, dx: Math.round(Math.random() * 30 - 15) };
      setHearts((s) => [...s.slice(-6), h]);
      setTimeout(() => setHearts((s) => s.filter((x) => x.id !== h.id)), 1200);
    }
    setPw(v);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!pw.trim() || busy) return;
    setBusy(true); setErr("");
    try {
      const r = await fetch("/api/unlock", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw }) });
      if (r.ok) {
        setLock("open");
        try { navigator.vibrate?.([10, 50, 20]); } catch {}
        setTimeout(() => { router.replace("/"); router.refresh(); }, 1500);
        return;
      }
      setLock("wrong"); setTimeout(() => setLock("idle"), 700);
      setErr(r.status === 429 ? "Too many tries. Please wait a few minutes." : r.status === 503 ? "This space isn't set up yet." : "That's not quite it. Try again.");
    } catch { setErr("Couldn't reach the server. Check your connection."); }
    setBusy(false);
  }

  return (
    <>
    <AnimatePresence>
      {lock === "open" && (
        <motion.div key="flash" aria-hidden className="unlock-flash pointer-events-none fixed inset-0 z-50"
          initial={{ opacity: 0, scale: 0.4, borderRadius: "50%" }} animate={{ opacity: [0, 0.95, 1], scale: 1.6, borderRadius: "0%" }}
          transition={{ duration: 1.1, delay: 0.45, ease: [0.4, 0, 0.2, 1] }} />
      )}
    </AnimatePresence>
    <motion.form
      onSubmit={submit} noValidate
      initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full max-w-sm text-center"
    >
      <HeartLock state={lock} className="mx-auto mb-5 h-20 w-[4.2rem]" />
      <p className="eyebrow !text-gold">{u.eyebrow}</p>
      <h1 className="display mt-3 text-[2.5rem]">Happy <span className="italic foil-text">Anniversary</span></h1>
      <div className="mt-4"><RingsDivider /></div>
      <p className="mx-auto mt-4 max-w-xs text-[15px] text-ivory/80">{u.text}</p>

      <div className="relative mt-8">
        <label htmlFor="pw" className="sr-only">Secret word</label>
        <input
          id="pw" type={show ? "text" : "password"} value={pw} onChange={(e) => type(e.target.value)}
          autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} enterKeyHint="go"
          aria-invalid={!!err} aria-describedby={err ? "pw-err" : undefined}
          placeholder="Our secret word"
          className="h-13 w-full rounded-full border border-gold/40 bg-paper px-6 pe-14 text-center text-[16px] text-burgundy placeholder:text-plum/60 shadow-soft outline-none transition-colors focus:border-gold focus:ring-2 focus:ring-gold/40"
        />
        {hearts.map((h) => (
          <svg key={h.id} aria-hidden viewBox="0 0 24 24" className="type-heart" style={{ left: `${h.x}%`, "--dx": `${h.dx}px` } as React.CSSProperties}>
            <path d="M12 21s-7.5-4.6-10-9.3C.4 8.3 2.3 4.5 6 4.5c2.2 0 3.6 1.2 6 3.6 2.4-2.4 3.8-3.6 6-3.6 3.7 0 5.6 3.8 4 7.2C19.5 16.4 12 21 12 21z" />
          </svg>
        ))}
        <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide word" : "Show word"} className="absolute end-1.5 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full text-plum">
          {show ? <EyeOff aria-hidden className="size-[18px]" strokeWidth={1.5} /> : <Eye aria-hidden className="size-[18px]" strokeWidth={1.5} />}
        </button>
      </div>

      <p id="pw-err" role="alert" className="mt-3 min-h-6 text-[13px] text-rose">{err}</p>

      <motion.button
        type="submit" whileTap={{ scale: 0.97 }} disabled={busy || !pw.trim()}
        className="group mx-auto mt-2 flex min-h-12 items-center gap-3 rounded-full foil px-9 text-[15px] font-semibold tracking-wide text-burgundy shadow-[0_16px_32px_-14px_rgb(20_6_14/.85),inset_0_1px_0_rgb(255_255_255/.6)] disabled:opacity-50"
      >
        {busy ? "Opening…" : u.button}
        <ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />
      </motion.button>

      {u.hint && <p className="mt-7 text-[13px] text-ivory/65">{u.hint}</p>}
    </motion.form>
    </>
  );
}
