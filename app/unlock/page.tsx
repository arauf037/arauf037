import UnlockForm from "./UnlockForm";
import { GoldLattice, StarField } from "@/components/ui/Ornaments";

const STARS = [{ top: "8%", left: "14%", size: 9 }, { top: "14%", left: "84%", size: 11, delay: "1s" }, { top: "26%", left: "8%", size: 6, o: 0.6, delay: "2s" }];

export default function UnlockPage() {
  return (
    <main className="velvet relative flex min-h-dvh items-center justify-center overflow-hidden px-5 py-10 text-ivory safe-top safe-bottom">
      <div aria-hidden className="sheen absolute inset-0" />
      <GoldLattice opacity={0.085} />
      <StarField stars={STARS} />
      <UnlockForm />
    </main>
  );
}
