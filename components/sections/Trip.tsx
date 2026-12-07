"use client";
import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";
import { Airplane, Suitcase } from "@/components/ui/Illustrations";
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
          <div className="overflow-hidden rounded-[1.5rem] border border-gold/50 bg-paper shadow-soft">
            <div className="relative">
              <Photo photo={trip.photo} className="rounded-none" />
              {/* a single, quiet flight path that draws once */}
              <svg aria-hidden viewBox="0 0 400 160" className="pointer-events-none absolute inset-0 size-full">
                <motion.path
                  d="M30 130 C 120 20, 260 20, 360 50" fill="none" stroke="#FFF5F0" strokeOpacity="0.95" strokeWidth="1.6" strokeDasharray="2 7" strokeLinecap="round"
                  initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2.2, ease: "easeInOut" }}
                />
              </svg>
              <motion.span
                className="absolute end-[7%] top-[24%] grid size-11 place-items-center rounded-full bg-paper/95 shadow-soft ring-1 ring-gold/60"
                initial={{ opacity: 0, scale: 0.7 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 1.8, duration: 0.5 }}
              >
                <Airplane className="size-7 rotate-[62deg]" />
              </motion.span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="eyebrow">Destination</p>
                  <h3 className="display mt-1.5 text-[2rem] text-balance">{trip.destination}</h3>
                  <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-gold/30 px-3.5 py-1.5 text-[13px] text-plum">
                    <CalendarDays aria-hidden className="size-4" strokeWidth={1.5} /> {trip.date}
                  </p>
                </div>
                <motion.div
                  className="-mt-1 w-16 shrink-0 -rotate-6 sm:w-20"
                  initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Suitcase className="w-full drop-shadow-[0_6px_6px_rgb(74_31_50/0.22)]" />
                </motion.div>
              </div>

              {trip.urdu && <p lang="ur" dir="rtl" className="urdu mt-5 text-[1.1rem]">{trip.urdu}</p>}

              <div aria-hidden className="hairline my-6" />
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-plum">Things to look forward to</p>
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
