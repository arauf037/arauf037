import type { PhotoItem } from "./types";

/** Welcome screen, unlock screen and closing screen. */
export const site = {
  title: "Our Little World",

  /** ✏️ Used for "24 · 12 · 2018 ⚭ 24 · 12 · 2026 · Eight years · 2,922 days" */
  weddingDate: "2018-12-24",
  anniversaryDate: "2026-12-24",

  unlock: {
    eyebrow: "PRIVATE · JUST FOR YOU",
    heading: "Happy Anniversary",
    text: "Type our secret word to open your surprise.",
    // Shown under the field as a gentle clue. Leave "" to hide.
    hint: "Hint: something only we would know.",
    button: "Open",
  },

  hero: {
    eyebrow: "EIGHT YEARS OF US",
    heading: "Happy Anniversary",
    text: "A little world I made just for you. Some memories, a few words, and a prayer for the years ahead.",
    cta: "Open your surprise",
    photo: {
      src: "early-02-dressed-up-glance.jpg",
      alt: "The two of us, dressed up",
      pos: "center 30%",
      ratio: "4/5",
    } satisfies PhotoItem,
  },

  closing: {
    eyebrow: "HAPPY 8TH ANNIVERSARY",
    text: "Here's to us, to our little family, and to all the memories still waiting to happen.",
    urdu: "یہ آٹھ سال تمہارے ساتھ گزرے، اور باقی ساری زندگی بھی تمہارے ساتھ ہی گزارنی ہے۔",
    signature: "With love, Abdul Rauf Saeed",
  },
};
