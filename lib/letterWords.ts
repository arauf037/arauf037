import type { letter as L } from "@/content/letter";

// The letter split into words, in reading order. scripts/voice-letter.mjs uses the same rules,
// so word N on screen is word N in private/media/letter-voice.json. Keep the two in step.
export const letterLines = (l: typeof L) => [l.to, l.greeting, ...l.paragraphs, l.signatureLead, l.signatureName].filter(Boolean) as string[];
export const splitWords = (line: string) => line.split(/\s+/).filter(Boolean);

/** Voice timings: [start, end] in seconds for every word, in order. */
export type VoiceTimings = { duration: number; words: [number, number][] };
