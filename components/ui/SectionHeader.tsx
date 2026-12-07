import Reveal from "./Reveal";

export default function SectionHeader({ eyebrow, title, text, id }: { eyebrow: string; title: string; text?: string; id?: string }) {
  return (
    <Reveal className="mb-10 text-center">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="display mt-3 text-[2rem] sm:text-4xl text-balance">{title}</h2>
      <div aria-hidden className="mx-auto mt-5 h-px w-12 bg-rose/60" />
      {text && <p className="mx-auto mt-5 max-w-sm text-[15px] text-stone-deep text-pretty">{text}</p>}
    </Reveal>
  );
}
