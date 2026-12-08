import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import { FloralLattice, RingsDivider, Sprig } from "@/components/ui/Ornaments";
import { timeline, type TimelineEntry } from "@/content/timeline";

function Media({ e, first }: { e: TimelineEntry; first: boolean }) {
  const [a, b] = e.photos;
  if (!a) return null;
  switch (e.layout) {
    case "pair":
      return (
        <div className="mt-6 grid grid-cols-2 gap-4 px-1">
          <Photo photo={a} className="print -rotate-[1.5deg] rounded-xl" />
          {b && <Photo photo={b} className="print mt-7 rotate-[1.2deg] rounded-xl" />}
        </div>
      );
    case "portrait":
      return (
        <div className="relative mx-auto mt-6 w-[72%]">
          <Photo photo={a} className="print rotate-[1deg] rounded-xl" />
          <Sprig className="absolute -left-6 -bottom-5 size-12" color="#C9A274" />
        </div>
      );
    default:
      return (
        <div className="relative mt-6">
          <Photo photo={a} className="print rounded-xl" />
          {first && <Sprig className="absolute -right-3.5 -top-6 size-12 -scale-x-100" color="#C9A274" />}
        </div>
      );
  }
}

/** Chapter I: one memory per screen. */
export default function JourneyPage({ index }: { index: number }) {
  const e = timeline[index];
  const [year, ...rest] = e.date.split(" · ");
  const quote = e.layout === "quote";
  return (
    <section aria-label={`Our journey, ${index + 1} of ${timeline.length}`} className="linen relative flex min-h-full flex-col overflow-hidden pt-20 pb-28">
      <FloralLattice />
      <div className={`shell relative my-auto w-full ${quote ? "text-center" : ""}`}>
        <Reveal y={10}>
          <p className="eyebrow">Chapter I · Our journey</p>
          {index === 0 && (
            <h2 className="display mt-2 text-[2.1rem] leading-tight text-burgundy">Little moments, <em className="text-plum">big memories</em></h2>
          )}
        </Reveal>
        <Reveal delay={0.1} className={index === 0 ? "mt-8" : "mt-5"}>
          <p className={`flex items-baseline gap-2.5 ${quote ? "justify-center" : ""}`}>
            <span className="display text-[3rem] leading-none text-goldink">{year}</span>
            {rest.length > 0 && <span className="text-[11px] uppercase tracking-[0.2em] text-plum">{rest.join(" · ")}</span>}
          </p>
          <h3 className={`display mt-2 text-[1.8rem] leading-tight text-balance text-burgundy ${quote ? "italic" : ""}`}>{e.title}</h3>
          {quote && <div className="mt-4 flex justify-center"><RingsDivider /></div>}
          <p className="mt-3 text-[15px] text-plum text-pretty">{e.text}</p>
        </Reveal>
        <Reveal delay={0.2}>
          <Media e={e} first={index === 0} />
          {e.urdu && (
            <p lang="ur" dir="rtl" className={`urdu mt-5 ${quote ? "text-center text-xl text-plum" : "text-[1.1rem] text-burgundy"}`}>{e.urdu}</p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
