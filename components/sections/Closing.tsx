import Reveal from "@/components/ui/Reveal";
import { GoldLattice, Moon, RingsDivider, StarField } from "@/components/ui/Ornaments";
import { site } from "@/content/site";

const STARS = [
  { top: "8%", left: "14%", size: 9 }, { top: "17%", left: "8%", size: 6, o: 0.6, delay: "1.5s" },
  { top: "11%", left: "84%", size: 12, delay: "0.7s" }, { top: "24%", left: "90%", size: 7, o: 0.7, delay: "2.6s" },
  { top: "5%", left: "48%", size: 6, o: 0.5, delay: "3.4s" },
];

export default function Closing() {
  const c = site.closing;
  return (
    <section id="closing" aria-label="Closing" className="night relative flex min-h-full flex-col justify-center overflow-hidden px-5 pb-32 pt-24 text-ivory">
      <div aria-hidden className="sheen absolute inset-0" />
      <GoldLattice opacity={0.07} fade="linear-gradient(#000, rgb(0 0 0 / .3) 50%, transparent 80%)" />
      <StarField stars={STARS} />
      <div className="shell relative text-center">
        <Reveal><Moon className="mx-auto size-24" shade="#2E1220" /></Reveal>
        <Reveal delay={0.1}><p className="eyebrow mt-8 !text-gold">{c.eyebrow}</p></Reveal>
        <Reveal delay={0.2}>
          <p className="display mt-4 text-[1.95rem] italic leading-snug text-balance sm:text-4xl">{c.text}</p>
        </Reveal>
        <Reveal delay={0.3}><div className="mt-7"><RingsDivider /></div></Reveal>
        <Reveal delay={0.4}>
          <p lang="ur" dir="rtl" className="urdu mt-5 text-center text-xl text-gold">{c.urdu}</p>
        </Reveal>
        <Reveal delay={0.5}>
          <p className="mt-6 text-[11px] uppercase tracking-[0.3em] text-rose">{c.signature}</p>
        </Reveal>
      </div>
    </section>
  );
}
