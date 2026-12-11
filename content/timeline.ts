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

// Written around the real photos. Change any line whenever you like.
export const timeline: TimelineEntry[] = [
  {
    id: "begin",
    date: "2018 · 24 December",
    title: "Where it all began",
    text: "Two families, one nikah, and two people who barely knew each other yet. I had no idea that day I was meeting my whole life.",
    urdu: "اُس دن ہم نے ایک دوسرے کا ہاتھ تھاما تھا، اور آج تک نہیں چھوڑا۔",
    layout: "wide",
    photos: [{ src: "wedding-01-walima-stage.jpg", alt: "The two of us on the stage at our walima", caption: "Our walima", ratio: "16/10" }],
  },
  {
    id: "knowing",
    date: "2019 · the first trips",
    title: "Getting to know you",
    text: "Cold mountains, silly selfies, long drives. How you like your chai, what makes you laugh, what makes you go quiet. I fell for you slowly, one trip and one ordinary day at a time.",
    layout: "pair",
    photos: [
      { src: "early-03-snow-slope.jpg", alt: "A selfie of us on a snowy slope", caption: "Our first snow together", ratio: "3/4" },
      { src: "early-04-abaya-gold-trim.jpg", alt: "A selfie of us, dressed up for an evening out", caption: "Getting to know you", ratio: "3/4" },
    ],
  },
  {
    id: "ayesha",
    date: "Then · came Ayesha",
    title: "The day you became a mother",
    text: "I held her, but I kept looking at you. Tired, happy, and somehow already knowing exactly what to do.",
    urdu: "تمہیں ماں بنتے دیکھنا، میری زندگی کا سب سے خوبصورت منظر ہے۔",
    layout: "portrait",
    photos: [{ src: "kids-07-newborn-family.jpg", alt: "The two of us with newborn Ayesha", caption: "Welcome, Ayesha", ratio: "3/4", pos: "center 40%" }],
  },
  {
    id: "family",
    date: "And then · Anaya & Abdullah",
    title: "Our little family",
    text: "Ayesha, Anaya, Abdullah. Our home got louder, messier, and so much happier. None of it would work without you holding it all together.",
    urdu: "یہ گھر تمہاری وجہ سے گھر ہے۔",
    layout: "pair",
    photos: [
      { src: "kids-03-ayesha-birthday-standing.jpg", alt: "Our family at Ayesha's birthday", caption: "Ayesha's birthday", ratio: "3/4" },
      { src: "kids-09-abdullah-portrait.jpg", alt: "Abdullah looking over his shoulder", caption: "Our Abdullah", ratio: "3/4", pos: "center 30%" },
    ],
  },
  {
    id: "umrah",
    date: "2023 · Umrah",
    title: "Together, in front of Him",
    text: "Of all the places we have been together, this is the one I hold closest. Standing there with you and the kids, asking for the same things.",
    urdu: "اللہ نے ہمیں اپنے گھر ساتھ بلایا، یہ سب سے بڑی نعمت تھی۔",
    layout: "wide",
    photos: [{ src: "umrah-2023-01-flight-ihram.jpg", alt: "The two of us in ihram on the flight for Umrah, with the kids", caption: "On our way to Umrah", ratio: "4/3" }],
  },
  {
    id: "still",
    date: "Lately · Kashmir",
    title: "Eight years in, still like this",
    text: "Not every day was easy. We got tired, we argued, we got through it. And eight years later, I still look at you the way I do in this photo.",
    layout: "portrait",
    photos: [{ src: "recent-02-kashmir-face-to-face.jpg", alt: "The two of us facing each other by the river in Kashmir", caption: "Kashmir", ratio: "3/4", pos: "center 30%" }],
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
