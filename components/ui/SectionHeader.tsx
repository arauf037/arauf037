import Reveal from "./Reveal";
import { RingsDivider } from "./Ornaments";

export default function SectionHeader({
  eyebrow, title, accent, text, id, tone = "light",
}: { eyebrow: string; title: string; accent?: string; text?: string; id?: string; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <Reveal className="relative mb-10 text-center">
      <p className={`eyebrow ${dark ? "!text-gold" : ""}`}>{eyebrow}</p>
      <h2 id={id} className={`display mt-3 text-[2.1rem] sm:text-[2.6rem] text-balance ${dark ? "text-ivory" : ""}`}>
        {title}
        {accent && <><br /><em className={dark ? "foil-text" : "text-plum"}>{accent}</em></>}
      </h2>
      <div className="mt-4"><RingsDivider /></div>
      {text && <p className={`mx-auto mt-4 max-w-sm text-[15px] text-pretty ${dark ? "text-ivory/80" : "text-plum"}`}>{text}</p>}
    </Reveal>
  );
}
