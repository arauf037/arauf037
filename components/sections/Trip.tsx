"use client";
import { motion } from "framer-motion";
import { CalendarDays, Plane } from "lucide-react";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { trip } from "@/content/trip";

export default function Trip() {
  return (
    <section id="next" aria-labelledby="next-title" className="py-20 sm:py-24">
      <div className="shell">
        <SectionHeader id="next-title" eyebrow={trip.eyebrow} title={trip.heading} text={trip.text} />

        <Reveal>
          <div className="overflow-hidden rounded-[1.5rem] border border-champagne bg-white shadow-soft">
            <div className="relative">
              <Photo photo={trip.photo} className="rounded-none" />
              {/* a single, quiet flight path that draws once */}
              <svg aria-hidden viewBox="0 0 400 160" className="pointer-events-none absolute inset-0 size-full">
                <motion.path
                  d="M30 130 C 120 20, 260 20, 360 50" fill="none" stroke="#FFFFFF" strokeOpacity="0.9" strokeWidth="1.6" strokeDasharray="2 7" strokeLinecap="round"
                  initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2.2, ease: "easeInOut" }}
                />
              </svg>
              <motion.span
                className="absolute end-[7%] top-[24%] grid size-9 place-items-center rounded-full bg-paper/95 text-rose-deep shadow-soft"
                initial={{ opacity: 0, scale: 0.7 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 1.8, duration: 0.5 }}
              >
                <Plane aria-hidden className="size-4 rotate-[20deg]" strokeWidth={1.6} />
              </motion.span>
            </div>

            <div className="p-6 sm:p-8">
              <p className="eyebrow">Destination</p>
              <h3 className="display mt-1.5 text-[2rem]">{trip.destination}</h3>
              <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-champagne/60 px-3.5 py-1.5 text-[13px] text-stone-deep">
                <CalendarDays aria-hidden className="size-4" strokeWidth={1.5} /> {trip.date}
              </p>

              {trip.urdu && <p lang="ur" dir="rtl" className="urdu mt-5 text-[1.1rem]">{trip.urdu}</p>}

              <div aria-hidden className="hairline my-6" />
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-stone-deep">Things to look forward to</p>
              <ul className="mt-3 space-y-2.5">
                {trip.lookForward.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-[15px]">
                    <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-rose" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
