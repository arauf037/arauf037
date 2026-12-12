// Prepares your recorded voice for the letter and times every word, so the app can highlight it as you speak.
//   npm run voice                       (reads private/originals/letter-voice.* : m4a, mp3, wav, ogg, opus, aac)
//   npm run voice -- --nudge 0.15       (shift all highlights later by 0.15s; negative = earlier)
// Writes private/media/letter-voice.mp3 + private/media/letter-voice.json (both git-ignored, served only after the secret word).
// How the timing works (no internet or AI model needed): the recording is split at its pauses, the pauses are matched to the
// letter's sentences and commas (by length), and within each stretch the words share the speaking time by their length.
import { stripTypeScriptTypes } from "node:module";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const IN_DIR = "private/originals", OUT_MP3 = "private/media/letter-voice.mp3", OUT_JSON = "private/media/letter-voice.json";
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? Number(process.argv[i + 1]) : d; };
const NUDGE = arg("--nudge", 0.05);          // highlight a hair after the word starts feels most natural
const SIL_DB = arg("--silence", -34), SIL_MIN = arg("--pause", 0.22);

const src = readdirSync(IN_DIR).find((f) => /^letter-voice\.(m4a|mp3|wav|ogg|opus|aac|webm|mp4)$/i.test(f));
if (!src) { console.error(`Put your recording in ${IN_DIR} as letter-voice.m4a (or .mp3/.wav/.ogg/.opus).`); process.exit(1); }

// ── 1. the letter's words (same rules as lib/letterWords.ts) ──
const tmp = mkdtempSync(path.join(tmpdir(), "olw-voice-"));
writeFileSync(path.join(tmp, "letter.mjs"), stripTypeScriptTypes(readFileSync("content/letter.ts", "utf8")));
const { letter } = await import(pathToFileURL(path.join(tmp, "letter.mjs")).href);
rmSync(tmp, { recursive: true, force: true });
const lines = [letter.to, letter.greeting, ...letter.paragraphs, letter.signatureLead, letter.signatureName].filter(Boolean);
const words = lines.flatMap((line, li) => line.split(/\s+/).filter(Boolean).map((w, k, arr) => ({ w, li, last: k === arr.length - 1 })));
const spoken = (w) => /[\p{L}\p{N}]/u.test(w);
const weight = (w) => (spoken(w) ? [...w.replace(/[^\p{L}\p{N}]/gu, "")].length + 1.5 : 0);
// "phrase" boundaries where a speaker naturally pauses: end of line, full stop, comma, !, ?
const ends = (x) => x.last || /[۔.!?؟،,:]$/.test(x.w.replace(/[^\p{L}\p{N}\p{P}]/gu, ""));
const phrases = []; let cur = [];
words.forEach((x, i) => { cur.push(i); if (ends(x)) { phrases.push(cur); cur = []; } });
if (cur.length) phrases.push(cur);

// ── 2. clean the audio: gentle high-pass, denoise, even loudness, trim silence at both ends ──
const ff = (args) => spawnSync("ffmpeg", ["-hide_banner", "-y", ...args], { encoding: "utf8", maxBuffer: 1 << 26 });
let r = ff(["-i", path.join(IN_DIR, src), "-af",
  "highpass=f=75,afftdn=nf=-28,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.15,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.35,areverse,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=200,loudnorm=I=-16:TP=-1.5:LRA=9",
  "-ar", "44100", "-ac", "1", "-c:a", "libmp3lame", "-b:a", "128k", "-map_metadata", "-1", OUT_MP3]);
if (r.status !== 0) { console.error(r.stderr.slice(-1500)); process.exit(1); }

// ── 3. find the pauses ──
r = ff(["-i", OUT_MP3, "-af", `silencedetect=noise=${SIL_DB}dB:d=${SIL_MIN}`, "-f", "null", "-"]);
const duration = Number(/Duration: (\d+):(\d+):([\d.]+)/.exec(r.stderr).slice(1).reduce((a, x) => a * 60 + Number(x), 0));
const sil = []; let s0 = null;
for (const m of r.stderr.matchAll(/silence_(start|end): ([\d.]+)/g)) {
  if (m[1] === "start") s0 = Number(m[2]); else if (s0 !== null) { sil.push([s0, Number(m[2])]); s0 = null; }
}
if (s0 !== null) sil.push([s0, duration]);
// speech segments between the pauses
const segs = []; let t = 0;
for (const [a, b] of sil) { if (a - t > 0.08) segs.push([t, a]); t = b; }
if (duration - t > 0.08) segs.push([t, duration]);

// ── 4. match runs of segments to runs of phrases (dynamic programming on length) ──
const pw = phrases.map((p) => p.reduce((a, i) => a + weight(words[i].w), 0));
const totalW = pw.reduce((a, b) => a + b, 0), totalS = segs.reduce((a, [x, y]) => a + y - x, 0);
const rate = totalS / totalW;                       // seconds per unit of word length
const P = phrases.length, S = segs.length, MAXR = 4, INF = 1e18;
const speech = (j0, j1) => { let d = 0; for (let j = j0; j < j1; j++) d += segs[j][1] - segs[j][0]; return d; };
const dp = Array.from({ length: P + 1 }, () => new Float64Array(S + 1).fill(INF));
const back = Array.from({ length: P + 1 }, () => new Array(S + 1).fill(null));
dp[0][0] = 0;
for (let i = 0; i <= P; i++) for (let j = 0; j <= S; j++) {
  if (dp[i][j] === INF) continue;
  for (let a = 1; a <= MAXR && i + a <= P; a++) for (let b = 1; b <= MAXR && j + b <= S; b++) {
    let want = 0; for (let k = i; k < i + a; k++) want += pw[k];
    const got = speech(j, j + b) / rate;
    const c = dp[i][j] + Math.log((got + 2) / (want + 2)) ** 2 * (want + 4) + (a - 1) * 0.6 + (b - 1) * 0.6;
    if (c < dp[i + a][j + b]) { dp[i + a][j + b] = c; back[i + a][j + b] = [i, j]; }
  }
}
if (dp[P][S] === INF) { console.error("Couldn't match the pauses to the letter. Is it the same text, read in order?"); process.exit(1); }
const blocks = []; for (let i = P, j = S; i > 0;) { const [pi, pj] = back[i][j]; blocks.unshift({ ph: [pi, i], sg: [pj, j] }); i = pi; j = pj; }

// ── 5. inside each block, words share the speaking time by length ──
const out = new Array(words.length);
for (const { ph, sg } of blocks) {
  const idx = phrases.slice(ph[0], ph[1]).flat();
  const ws = idx.map((i) => weight(words[i].w)), W = ws.reduce((a, b) => a + b, 0) || 1;
  const parts = segs.slice(sg[0], sg[1]), D = parts.reduce((a, [x, y]) => a + y - x, 0);
  // map "speech time" → real time, skipping the small pauses inside the block
  const at = (u) => { for (const [x, y] of parts) { if (u <= y - x) return x + u; u -= y - x; } return parts.at(-1)[1]; };
  let acc = 0, prevEnd = parts[0][0];
  idx.forEach((wi, k) => {
    if (!ws[k]) { out[wi] = [prevEnd, prevEnd]; return; }
    const a = at((acc / W) * D), b = at(((acc + ws[k]) / W) * D); acc += ws[k];
    out[wi] = [a, b]; prevEnd = b;
  });
}
const round = (x) => Math.round(Math.max(0, x + NUDGE) * 100) / 100;
writeFileSync(OUT_JSON, JSON.stringify({ duration: Math.round(duration * 100) / 100, words: out.map(([a, b]) => [round(a), round(b)]) }));
console.log(`✓ ${OUT_MP3} (${duration.toFixed(1)}s) · ${words.length} words · ${segs.length} speech stretches → ${phrases.length} phrases · ${OUT_JSON}`);
