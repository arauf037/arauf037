"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { Moon, RingsDivider } from "@/components/ui/Ornaments";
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
      <Moon className="mx-auto mb-5 size-16" />
      <p className="eyebrow !text-gold">{u.eyebrow}</p>
      <h1 className="display mt-3 text-[2.5rem]">Happy <span className="italic foil-text">Anniversary</span></h1>
      <div className="mt-4"><RingsDivider /></div>
      <p className="mx-auto mt-4 max-w-xs text-[15px] text-ivory/80">{u.text}</p>

      <div className="relative mt-8">
        <label htmlFor="pw" className="sr-only">Secret word</label>
        <input
          id="pw" type={show ? "text" : "password"} value={pw} onChange={(e) => setPw(e.target.value)}
          autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} enterKeyHint="go"
          aria-invalid={!!err} aria-describedby={err ? "pw-err" : undefined}
          placeholder="Our secret word"
          className="h-13 w-full rounded-full border border-gold/40 bg-paper px-6 pe-14 text-center text-[16px] text-burgundy placeholder:text-plum/60 shadow-soft outline-none transition-colors focus:border-gold focus:ring-2 focus:ring-gold/40"
        />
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
  );
}
