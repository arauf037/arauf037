import type { PhotoItem } from "./types";

/** Welcome screen, unlock screen and closing screen. */
export const site = {
  title: "Our Little World",

  unlock: {
    eyebrow: "PRIVATE · JUST FOR YOU",
    heading: "Our Little World",
    text: "Type our secret word to open your surprise.",
    // Shown under the field as a gentle clue. Leave "" to hide.
    hint: "Hint: something only we would know.",
    button: "Open",
  },

  hero: {
    eyebrow: "A LITTLE SOMETHING FOR YOU",
    heading: "Our Little World",
    text: "Some memories, a few words, and everything that makes this journey ours.",
    cta: "Open your surprise",
    photo: {
      src: "hero.jpg",
      alt: "The two of us together",
      ratio: "4/5",
    } satisfies PhotoItem,
  },

  closing: {
    text: "Here's to us, to our little family, and to all the memories still waiting to happen.",
    // ✏️ Replace with your own short Urdu line.
    urdu: "یہاں اپنی ایک چھوٹی سی آخری بات لکھیں۔",
    signature: "With love",
  },
};
