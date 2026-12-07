import Reveal from "@/components/ui/Reveal";
import { site } from "@/content/site";

export default function Closing() {
  const c = site.closing;
  return (
    <section id="closing" aria-label="Closing" className="px-5 pb-8 pt-16 sm:pt-24">
      <div className="shell text-center">
        <div aria-hidden className="hairline mb-14" />
        <Reveal>
          <p className="display text-[1.9rem] italic leading-snug text-balance sm:text-4xl">{c.text}</p>
        </Reveal>
        <Reveal delay={0.25}>
          <p lang="ur" dir="rtl" className="urdu mt-8 text-center text-xl text-rose-deep">{c.urdu}</p>
        </Reveal>
        <Reveal delay={0.45}>
          <p className="mt-10 text-[11px] uppercase tracking-[0.3em] text-stone-deep">{c.signature}</p>
        </Reveal>
      </div>
    </section>
  );
}
