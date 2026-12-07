import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { timeline, type TimelineEntry } from "@/content/timeline";

function Media({ e }: { e: TimelineEntry }) {
  const [a, b] = e.photos;
  if (!a) return null;
  switch (e.layout) {
    case "pair":
      return (
        <div className="mt-5 grid grid-cols-2 gap-3">
          <Photo photo={a} className="rounded-2xl shadow-soft" />
          {b && <Photo photo={b} className="mt-8 rounded-2xl shadow-soft" />}
        </div>
      );
    case "portrait":
      return (
        <div className="relative mt-5 ms-auto w-[78%]">
          <div aria-hidden className="absolute -start-3 top-3 size-full rounded-2xl border border-rose/50" />
          <Photo photo={a} className="rounded-2xl shadow-soft" />
        </div>
      );
    default:
      return <Photo photo={a} className="mt-5 rounded-2xl shadow-soft" />;
  }
}

function Entry({ e }: { e: TimelineEntry }) {
  return (
    <li className="relative">
      <span aria-hidden className="absolute top-2 -start-[calc(1.75rem+5.5px)] size-2.5 rounded-full border-2 border-rose bg-ivory sm:-start-[calc(2.5rem+5.5px)]" />
      <Reveal>
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-stone-deep">{e.date}</p>
        {e.layout === "quote" ? (
          <>
            <h3 className="display mt-2 text-[1.75rem] italic text-balance">{e.title}</h3>
            <p className="mt-3 text-[15px] text-stone-deep text-pretty">{e.text}</p>
            {e.urdu && <p lang="ur" dir="rtl" className="urdu mt-3 text-xl text-rose-deep">{e.urdu}</p>}
          </>
        ) : (
          <>
            <h3 className="display mt-1.5 text-[1.65rem] text-balance">{e.title}</h3>
            <p className="mt-2 text-[15px] text-stone-deep text-pretty">{e.text}</p>
            <Media e={e} />
            {e.urdu && <p lang="ur" dir="rtl" className="urdu mt-4 text-[1.05rem] text-charcoal/90">{e.urdu}</p>}
          </>
        )}
      </Reveal>
    </li>
  );
}

export default function Timeline() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="pt-16 pb-20 sm:pt-24">
      <div className="shell">
        <SectionHeader id="journey-title" eyebrow="Our journey" title="Little moments, big memories" />
        <ol className="relative ms-2 space-y-16 border-s border-champagne ps-7 sm:ps-10">
          {timeline.map((e) => <Entry key={e.id} e={e} />)}
        </ol>
      </div>
    </section>
  );
}
