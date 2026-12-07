import type { PhotoItem } from "./types";

// ✏️ Fill in when you're ready. Nothing here is a real plan yet.
export const trip = {
  eyebrow: "ONE MORE ADVENTURE",
  heading: "What's next?",
  text: "Because there are still so many places to explore together.",
  destination: "Our next destination",
  date: "Date to be decided",
  // Optional Urdu note
  urdu: "یہاں سفر کے بارے میں ایک چھوٹا سا پیغام لکھیں۔",
  lookForward: [
    "One thing we'll do together",
    "Something the kids will love",
    "A slow morning with no plans",
  ],
  photo: { src: "trip.jpg", alt: "Our next adventure", ratio: "16/10" } satisfies PhotoItem,
};
