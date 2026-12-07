/** "24 · 12 · 2018" */
export const dotDate = (iso: string) => {
  const [y, m, d] = iso.split("-");
  return `${d} · ${m} · ${y}`;
};

const WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];

/** Whole years and days between two ISO dates (UTC, so time zones can't shift it). */
export function together(fromIso: string, toIso: string) {
  const a = Date.UTC(...(fromIso.split("-").map(Number) as [number, number, number]).map((v, i) => (i === 1 ? v - 1 : v)) as [number, number, number]);
  const b = Date.UTC(...(toIso.split("-").map(Number) as [number, number, number]).map((v, i) => (i === 1 ? v - 1 : v)) as [number, number, number]);
  const days = Math.round((b - a) / 86_400_000);
  const years = Number(toIso.slice(0, 4)) - Number(fromIso.slice(0, 4)) - (toIso.slice(5) < fromIso.slice(5) ? 1 : 0);
  return { days, years, yearsWord: WORDS[years] ?? String(years) };
}
