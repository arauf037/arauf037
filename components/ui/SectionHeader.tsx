import Reveal from "./Reveal";

export default function SectionHeader({
  eyebrow, title, text, id, tone = "light",
}: { eyebrow: string; title: string; text?: string; id?: string; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <Reveal className="mb-10 text-center">
      <p className={`eyebrow ${dark ? "!text-gold" : ""}`}>{eyebrow}</p>
      <h2 id={id} className={`display mt-3 text-[2rem] sm:text-4xl text-balance ${dark ? "text-ivory" : ""}`}>{title}</h2>
      <div aria-hidden className={`mx-auto mt-5 h-px w-12 ${dark ? "bg-gold/70" : "bg-rose/70"}`} />
      {text && <p className={`mx-auto mt-5 max-w-sm text-[15px] text-pretty ${dark ? "text-ivory/75" : "text-plum"}`}>{text}</p>}
    </Reveal>
  );
}
