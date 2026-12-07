import Reveal from "@/components/ui/Reveal";
import { Moon } from "@/components/ui/Illustrations";
import { site } from "@/content/site";

export default function Closing() {
  const c = site.closing;
  return (
    <section id="closing" aria-label="Closing" className="bg-burgundy px-5 pb-36 pt-20 text-ivory sm:pt-28">
      <div className="shell text-center">
        <Reveal><Moon className="mx-auto mb-8 size-12 opacity-90" /></Reveal>
        <Reveal>
          <p className="display text-[1.9rem] italic leading-snug text-balance sm:text-4xl">{c.text}</p>
        </Reveal>
        <Reveal delay={0.25}>
          <p lang="ur" dir="rtl" className="urdu mt-8 text-center text-xl text-gold">{c.urdu}</p>
        </Reveal>
        <Reveal delay={0.45}>
          <p className="mt-10 text-[11px] uppercase tracking-[0.3em] text-rose">{c.signature}</p>
        </Reveal>
      </div>
    </section>
  );
}
