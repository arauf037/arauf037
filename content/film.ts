import type { PhotoItem } from "./types";
import { site } from "./site";
import { timeline } from "./timeline";
import { gallery } from "./gallery";

/**
 * "Our film": a short slideshow of your photos with your song.
 * Plays inside the app (Family section → "Watch our film"), and `npm run film`
 * renders the same film as an MP4 you can keep or share privately.
 */
export const film = {
  title: "Our Little World",
  subtitle: "Eight years, in pictures",
  endLine: "Happy 8th anniversary",

  // ✏️ Put the song file in /private/media (e.g. our-song.mp3). Use a song you own a copy of.
  song: {
    src: "our-song.mp3",
    title: "Tum Ho",
    artist: "Mohit Chauhan · Rockstar",
    /** start the song from this second (skip a long intro) */
    startAt: 0,
  },

  /** seconds each photo stays on screen */
  secondsPerPhoto: 5,

  /** The photos, in the order they happened. */
  photos: [
    ...timeline.slice(0, 1).flatMap((t) => t.photos),
    ...gallery.slice(0, 2),
    site.hero.photo,
    ...gallery.slice(2, 7),
    ...timeline[1].photos,
    ...timeline[2].photos,
    gallery[7],
    ...timeline[3].photos,
    ...gallery.slice(8, 11),
    { src: "kids-06-window-smile.jpg", alt: "Smiling by the window", caption: "Our girls", pos: "center 30%" },
    ...timeline[4].photos,
    ...gallery.slice(11, 13),
    ...timeline[5].photos,
    ...gallery.slice(13),
  ] as PhotoItem[],
};
