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

// ✏️ Replace every entry: real dates, real titles, a few honest lines. Add / delete entries freely.
export const timeline: TimelineEntry[] = [
  {
    id: "begin",
    date: "2018 · December",
    title: "Where it all began",
    text: "Write a few lines about how it started: the place, the day, what you remember feeling.",
    urdu: "یہاں ایک چھوٹی سی اردو سطر لکھیں۔",
    layout: "wide",
    photos: [{ src: "timeline-01.jpg", alt: "Where it all began", ratio: "4/3" }],
  },
  {
    id: "adventures",
    date: "Year",
    title: "Our first adventures",
    text: "The first trip, the first long drive, the first time you realised this was something special.",
    layout: "pair",
    photos: [
      { src: "timeline-02a.jpg", alt: "An early adventure", ratio: "3/4" },
      { src: "timeline-02b.jpg", alt: "Another early adventure", ratio: "4/5" },
    ],
  },
  {
    id: "family",
    date: "Year",
    title: "The little family moments",
    text: "A moment from when our family grew, the kind you wish you could replay.",
    urdu: "یہاں اس لمحے کے بارے میں ایک جملہ۔",
    layout: "portrait",
    photos: [{ src: "timeline-03.jpg", alt: "A little family moment", ratio: "3/4" }],
  },
  {
    id: "growing",
    date: "Year",
    title: "Growing together",
    text: "The seasons that tested us, and how we came out of them closer.",
    layout: "wide",
    photos: [{ src: "timeline-04.jpg", alt: "Growing together", ratio: "16/10" }],
  },
  {
    id: "ordinary",
    date: "Every day",
    title: "All the ordinary days that became special",
    text: "Tea in the evening. The school run. The jokes only we get. Write the ordinary things you would never trade.",
    urdu: "عام دن، جو ہمارے لیے خاص بن گئے۔",
    layout: "quote",
    photos: [],
  },
];
