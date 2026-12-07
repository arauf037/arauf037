export type Ratio = "4/5" | "3/4" | "1/1" | "4/3" | "16/10" | "2/3";

/** `src` is a file name inside /private/photos (e.g. "family-01.jpg"). Missing files show a tasteful placeholder. */
export type PhotoItem = {
  src: string;
  alt: string;
  caption?: string;
  ratio?: Ratio;
};
