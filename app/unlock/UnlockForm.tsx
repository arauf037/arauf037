"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { site } from "@/content/site";

export default function UnlockForm() {
  const u = site.unlock;
  const router = useRouter();
  const [pw, setPw] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!pw.trim() || busy) return;
    setBusy(true); setErr("");
    try {
      const r = await fetch("/api/unlock", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw }) });
      if (r.ok) { router.replace("/"); router.refresh(); return; }
      setErr(r.status === 429 ? "Too many tries. Please wait a few minutes." : r.status === 503 ? "This space isn't set up yet." : "That's not quite it. Try again.");
    } catch { setErr("Couldn't reach the server. Check your connection."); }
    setBusy(false);
  }

  return (
    <motion.form
      onSubmit={submit} noValidate
      initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full max-w-sm text-center"
    >
      <svg aria-hidden viewBox="0 0 64 72" className="mx-auto mb-6 h-14">
        <path d="M6 70 V30 A26 26 0 0 1 58 30 V70 Z" fill="none" stroke="var(--color-rose)" strokeWidth="1.2" />
        <path d="M16 70 V32 A16 16 0 0 1 48 32 V70 Z" fill="var(--color-champagne)" />
        <circle cx="32" cy="31" r="2.6" fill="var(--color-rose)" />
      </svg>
      <p className="eyebrow">{u.eyebrow}</p>
      <h1 className="display mt-3 text-[2.5rem]">Our <span className="italic text-rose-deep">Little</span> World</h1>
      <p className="mx-auto mt-3 max-w-xs text-[15px] text-stone-deep">{u.text}</p>

      <div className="relative mt-8">
        <label htmlFor="pw" className="sr-only">Secret word</label>
        <input
          id="pw" type={show ? "text" : "password"} value={pw} onChange={(e) => setPw(e.target.value)}
          autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} enterKeyHint="go"
          aria-invalid={!!err} aria-describedby={err ? "pw-err" : undefined}
          placeholder="Our secret word"
          className="h-13 w-full rounded-full border border-champagne bg-white px-6 pe-14 text-center text-[16px] text-charcoal placeholder:text-stone/70 shadow-soft outline-none transition-colors focus:border-rose"
        />
        <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide word" : "Show word"} className="absolute end-1.5 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full text-stone-deep">
          {show ? <EyeOff aria-hidden className="size-[18px]" strokeWidth={1.5} /> : <Eye aria-hidden className="size-[18px]" strokeWidth={1.5} />}
        </button>
      </div>

      <p id="pw-err" role="alert" className="mt-3 min-h-6 text-[13px] text-rose-deep">{err}</p>

      <motion.button
        type="submit" whileTap={{ scale: 0.97 }} disabled={busy || !pw.trim()}
        className="group mx-auto mt-2 flex min-h-12 items-center gap-3 rounded-full bg-charcoal px-9 text-[15px] font-medium tracking-wide text-ivory shadow-soft disabled:opacity-40"
      >
        {busy ? "Opening…" : u.button}
        <ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />
      </motion.button>

      {u.hint && <p className="mt-7 text-[13px] text-stone-deep">{u.hint}</p>}
    </motion.form>
  );
}
