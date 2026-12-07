import UnlockForm from "./UnlockForm";

export default function UnlockPage() {
  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden px-5 py-10 safe-top safe-bottom">
      <div aria-hidden className="pointer-events-none absolute -top-24 left-1/2 size-[26rem] -translate-x-1/2 rounded-full bg-champagne/50 blur-3xl" />
      <UnlockForm />
    </main>
  );
}
