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
    title: "Tum Se Hi",
    artist: "Mohit Chauhan · Jab We Met",
    /** start the song from this second (skip a long intro) */
    startAt: 0,
  },

  /** seconds each photo stays on screen */
  secondsPerPhoto: 4.5,

  /**
   * ✏️ The photos, in order. By default: the hero photo, every timeline photo, then the family gallery.
   * Replace with your own list for full control, e.g.
   *   photos: [{ src: "film-01.jpg", alt: "", caption: "Our wedding day" }, …]
   */
  photos: [
    site.hero.photo,
    ...timeline.flatMap((t) => t.photos.map((p) => ({ ...p, caption: p.caption ?? t.title }))),
    ...gallery,
  ] as PhotoItem[],
};
