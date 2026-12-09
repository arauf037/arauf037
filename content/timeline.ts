import type { PhotoItem } from "./types";

export type TimelineEntry = {
  id: string;
  /** "2018 · December": the first part is set large in gold, the rest as a small label */
  date: string;
  title: string;
  /** Short personal description (English) */
  text: string;
  /** Optional Urdu caption */
  urdu?: string;
  photos: PhotoItem[];
  /** wide = one big photo · pair = two staggered photos · portrait = one tall photo, text beside · quote = text only */
  layout: "wide" | "pair" | "portrait" | "quote";
};

// Gentle defaults written from what we know; change any line to a real detail whenever you like.
export const timeline: TimelineEntry[] = [
  {
    id: "begin",
    date: "2018 · 24 December",
    title: "Where it all began",
    text: "Two families, one nikah, and two people who barely knew each other yet. I had no idea that day I was meeting my whole life.",
    urdu: "اُس دن ہم نے ایک دوسرے کا ہاتھ تھاما تھا، اور آج تک نہیں چھوڑا۔",
    layout: "wide",
    photos: [{ src: "timeline-01.jpg", alt: "Where it all began", ratio: "4/3" }],
  },
  {
    id: "knowing",
    date: "2019 · the first year",
    title: "Getting to know you",
    text: "How you like your chai, what makes you laugh, what makes you go quiet. I fell for you slowly, one ordinary day at a time.",
    layout: "pair",
    photos: [
      { src: "timeline-02a.jpg", alt: "The early days", ratio: "3/4" },
      { src: "timeline-02b.jpg", alt: "The early days", ratio: "4/5" },
    ],
  },
  {
    id: "family",
    date: "Then · came the kids",
    title: "Our little family",
    text: "Our home got louder, messier, and so much happier. Watching you become a mother is something I'll never stop being grateful for.",
    urdu: "تمہیں ماں بنتے دیکھنا، میری زندگی کا سب سے خوبصورت منظر ہے۔",
    layout: "portrait",
    photos: [{ src: "timeline-03.jpg", alt: "Our little family", ratio: "3/4" }],
  },
  {
    id: "growing",
    date: "Always · through everything",
    title: "Growing together",
    text: "Not every day was easy. We argued, we got tired, we got through it. And every time, we came out of it a little closer.",
    layout: "wide",
    photos: [{ src: "timeline-04.jpg", alt: "Growing together", ratio: "16/10" }],
  },
  {
    id: "ordinary",
    date: "Every day",
    title: "All the ordinary days that became special",
    text: "Morning chai, family outings, late-night talks, the jokes only we understand. The small things I would never trade.",
    urdu: "عام دن، جو تمہاری وجہ سے خاص بن گئے۔",
    layout: "quote",
    photos: [],
  },
];
