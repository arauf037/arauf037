import UnlockForm from "./UnlockForm";

export default function UnlockPage() {
  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-burgundy px-5 py-10 text-ivory safe-top safe-bottom">
      <div aria-hidden className="pointer-events-none absolute -top-32 left-1/2 size-[28rem] -translate-x-1/2 rounded-full bg-plum/45 blur-3xl" />
      <UnlockForm />
    </main>
  );
}
