import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { FloralLattice, Sprig } from "@/components/ui/Ornaments";
import { timeline, type TimelineEntry } from "@/content/timeline";

function Media({ e, first }: { e: TimelineEntry; first: boolean }) {
  const [a, b] = e.photos;
  if (!a) return null;
  switch (e.layout) {
    case "pair":
      return (
        <div className="mt-5 grid grid-cols-2 gap-4 px-1">
          <Photo photo={a} className="print -rotate-[1.5deg] rounded-xl" />
          {b && <Photo photo={b} className="print mt-7 rotate-[1.2deg] rounded-xl" />}
        </div>
      );
    case "portrait":
      return (
        <div className="relative mt-6 ms-auto w-[78%]">
          <Photo photo={a} className="print rotate-[1deg] rounded-xl" />
          <Sprig className="absolute -left-6 -bottom-5 size-12" color="#C9A274" />
        </div>
      );
    default:
      return (
        <div className="relative mt-5">
          <Photo photo={a} className="print rounded-xl" />
          {first && <Sprig className="absolute -right-3.5 -top-6 size-12 -scale-x-100" color="#C9A274" />}
        </div>
      );
  }
}

function Entry({ e, first }: { e: TimelineEntry; first: boolean }) {
  return (
    <li className="relative">
      <span aria-hidden className="foil absolute top-3 -start-[calc(1.75rem+6px)] size-[13px] rounded-full shadow-[0_0_0_3px_var(--color-ivory),0_0_0_4px_rgb(217_182_140/.6)] sm:-start-[calc(2.5rem+6px)]" />
      <Reveal>
        <p className="flex items-baseline gap-2.5">
          <span className="display text-[2.6rem] leading-none text-goldink">{e.date.split(" · ")[0]}</span>
          {e.date.includes(" · ") && <span className="text-[11px] uppercase tracking-[0.2em] text-plum">{e.date.split(" · ").slice(1).join(" · ")}</span>}
        </p>
        <h3 className={`display mt-2 text-[1.65rem] text-balance ${e.layout === "quote" ? "italic" : ""}`}>{e.title}</h3>
        <p className="mt-2 text-[15px] text-plum text-pretty">{e.text}</p>
        <Media e={e} first={first} />
        {e.urdu && (
          <p lang="ur" dir="rtl" className={`urdu mt-4 ${e.layout === "quote" ? "text-xl text-plum" : "text-[1.05rem] text-burgundy"}`}>{e.urdu}</p>
        )}
      </Reveal>
    </li>
  );
}

export default function Timeline() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="linen relative overflow-hidden pt-16 pb-20 sm:pt-24">
      <FloralLattice />
      <div className="shell relative">
        <SectionHeader id="journey-title" eyebrow="Chapter I · Our journey" title="Little moments," accent="big memories" />
        <div className="relative ms-2">
          <span aria-hidden className="absolute inset-y-2 start-[5px] w-[1.5px] bg-[linear-gradient(#E3C59C,#C9A274_40%,rgb(217_182_140/.15))]" />
          <ol className="relative space-y-16 ps-7 sm:ps-10">
            {timeline.map((e, i) => <Entry key={e.id} e={e} first={i === 0} />)}
          </ol>
        </div>
      </div>
    </section>
  );
}
