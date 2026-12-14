// Builds the background video for the letter reel: your Kashmir clips and photos, slowed, softly moving,
// and graded into a "December night" look (midnight-blue shadows, amber highlights, soft glow, grain, vignette).
//   npm run reel-bg        → private/media/letter-reel.mp4  (720×1280, no sound; git-ignored, served only after the secret word)
// Sources live in private/originals/reel (git-ignored). The sparkle, bokeh and light leaks are added live in the app on top.
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const SRC = "private/originals/reel", OUT = "private/media/letter-reel.mp4";
const W = 720, H = 1280, FPS = 30, X = 1.6;   // crossfade length (s)

// day footage → blue-hour night; real night footage → warmer, deeper
const DAY2NIGHT = "eq=brightness=-0.07:contrast=1.07:saturation=0.7:gamma=0.8,colorbalance=rs=-0.07:gs=-0.02:bs=0.13:rm=-0.04:gm=-0.01:bm=0.07:rh=0.10:gh=0.04:bh=-0.06";
const NIGHT = "eq=gamma=1.12:saturation=1.1:contrast=1.04,colorbalance=rs=-0.02:bs=0.05:rh=0.07:gh=0.02:bh=-0.04";
const NIGHT_STILL = "eq=gamma=1.25:brightness=0.02:saturation=1.05:contrast=1.06,colorbalance=rs=-0.03:bs=0.07:rh=0.08:gh=0.03:bh=-0.04";
const FINISH = "gblur=sigma=0.7,vignette=angle=0.6,noise=alls=5:allf=t+u,format=yuv420p";

/**
 * The sequence. v = video: from/len (source seconds), speed (<1 = slow motion), pan (landscape → slow sideways glide)
 *               p = photo: dur (s), zoom (end zoom), dir (x drift, -1..1), up (tilt up)
 *                   crop [x, y, w] = 9:16 window of the photo (fractions of its width/height) — keeps faces and clutter out
 *                   pan [from, to] = landscape photo: glide sideways across it (x fractions), full height
 */
const SEQ = [
  { v: "v-night-bonfire-120fps.mp4", from: 0.5, len: 5, speed: 0.25, grade: NIGHT },          // fire, lamp starbursts, real slow motion
  { p: "d-clouds-portrait.jpg", dur: 8, zoom: 1.08, dir: 0, up: true, grade: DAY2NIGHT },        // moonlit clouds over the meadow
  { v: "v-river-pan.mp4", from: 0, len: 8.4, speed: 0.5, pan: true, grade: DAY2NIGHT },        // the river valley, gliding
  { p: "d-valley-clouds.jpg", crop: [0.37, 0, 0.26], dur: 8, zoom: 1.1, dir: 0, grade: DAY2NIGHT },
  { v: "v-waterfall.mp4", from: 0, len: 3.2, speed: 0.4, grade: DAY2NIGHT },                   // waterfall in slow motion
  { p: "d-rapids.jpg", pan: [0.12, 0.55], dur: 9, grade: DAY2NIGHT },                            // white water, gliding past
  { p: "d-river-forest-glass.jpg", crop: [0.2, 0, 0.544], dur: 8, zoom: 1.1, dir: 0.3, grade: DAY2NIGHT },
  { v: "v-cablecar-arriving-b.mp4", from: 3, len: 8, speed: 0.6, grade: DAY2NIGHT },          // cable car gliding in under the clouds
  { p: "d-village-clouds.jpg", pan: [0.18, 0.5], dur: 9, grade: DAY2NIGHT },                     // snow peaks behind the wooden village
  { p: "d-sunburst-field.jpg", crop: [0.505, 0, 0.316], dur: 8, zoom: 1.1, dir: 0.3, grade: DAY2NIGHT }, // light breaking through
  { p: "d-sunray-hill.jpg", crop: [0.4, 0.05, 0.544], dur: 8, zoom: 1.1, dir: -0.2, grade: DAY2NIGHT },
  { p: "d-river-valley.jpg", crop: [0.35, 0, 0.316], dur: 8, zoom: 1.1, dir: -0.3, grade: DAY2NIGHT },
  { p: "d-night-river-terrace.jpg", pan: [0.2, 0.62], dur: 9, grade: NIGHT_STILL },             // the river at night, lanterns on the terrace
  { p: "p-night-bonfire.jpg", dur: 8, zoom: 1.1, dir: 0.2, grade: NIGHT },
  { v: "v-night-bonfire-120fps.mp4", from: 21.6, len: 4.6, speed: 0.33, grade: NIGHT },       // ends on the glowing LOVE KASHMIR sign
];

const ff = (args) => {
  const r = spawnSync("ffmpeg", ["-hide_banner", "-v", "error", "-y", ...args], { encoding: "utf8", maxBuffer: 1 << 26 });
  if (r.status !== 0) { console.error(r.stderr.slice(-2000)); process.exit(1); }
};
const enc = ["-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-an"];
const tmp = mkdtempSync(path.join(tmpdir(), "olw-reel-"));

const parts = [];
for (const [i, s] of SEQ.entries()) {
  const out = path.join(tmp, `s${i}.mp4`);
  const src = path.join(SRC, s.v ?? s.p);
  if (!existsSync(src)) { console.error(`missing ${src}`); process.exit(1); }
  if (s.v) {
    const dur = s.len / s.speed;
    const slow = `setpts=${(1 / s.speed).toFixed(4)}*PTS,framerate=fps=${FPS}:interp_start=0:interp_end=255`;
    const frame = s.pan
      ? `scale=-2:${H},crop=${W}:${H}:x='(iw-${W})*(0.1+0.8*t/${dur})':y=0`
      // a gentle push-in so every shot breathes
      : `scale=${W * 1.1}:${H * 1.1}:force_original_aspect_ratio=increase,crop=${W * 1.1}:${H * 1.1},scale=w='${W}*(1.1-0.08*t/${dur})':h=-2:eval=frame,crop=${W}:${H}`;
    ff(["-ss", String(s.from), "-t", String(s.len), "-i", src, "-vf", `${slow},${frame},${s.grade},${FINISH}`, "-t", dur.toFixed(3), "-r", String(FPS), ...enc, out]);
    parts.push({ out, dur });
  } else {
    const n = Math.round(s.dur * FPS);
    const pre = s.crop ? `crop=w=iw*${s.crop[2]}:h=iw*${s.crop[2]}*16/9:x=iw*${s.crop[0]}:y=ih*${s.crop[1]},` : "";
    let vf;
    if (s.pan) {
      // render at 2× and glide across, then scale down: smooth sub-pixel motion
      const [a, b] = s.pan;
      vf = `scale=-2:${H * 2}:flags=lanczos,crop=${W * 2}:${H * 2}:x='iw*(${a}+(${b - a})*n/${n})':y=0,scale=${W}:${H}:flags=lanczos,fps=${FPS}`;
    } else {
      const z = `1+${(s.zoom - 1).toFixed(3)}*on/${n}`;
      const x = `(iw-iw/zoom)/2+${s.dir}*(iw-iw/zoom)/2*on/${n}`;
      const y = s.up ? `(ih-ih/zoom)*(1-on/${n})` : `(ih-ih/zoom)/2`;
      vf = `${pre}scale=${W * 2}:${H * 2}:force_original_aspect_ratio=increase:flags=lanczos,crop=${W * 2}:${H * 2},zoompan=z='${z}':x='${x}':y='${y}':d=1:s=${W}x${H}:fps=${FPS}`;
    }
    ff(["-loop", "1", "-framerate", String(FPS), "-t", String(s.dur), "-i", src, "-vf", `${vf},${s.grade},${FINISH}`,
      "-frames:v", String(n), ...enc, out]);
    parts.push({ out, dur: n / FPS });
  }
  process.stdout.write(`\r  shot ${i + 1}/${SEQ.length}`);
}

// crossfade everything together, fade in from and out to black
let chain = "", last = "[0:v]", t = parts[0].dur;
for (let i = 1; i < parts.length; i++) {
  const tag = `[x${i}]`;
  chain += `${last}[${i}:v]xfade=transition=fade:duration=${X}:offset=${(t - X).toFixed(3)}${tag};`;
  last = tag; t += parts[i].dur - X;
}
chain += `${last}fade=t=in:st=0:d=1.5,fade=t=out:st=${(t - 2).toFixed(3)}:d=2,format=yuv420p[v]`;
ff([...parts.flatMap((p) => ["-i", p.out]), "-filter_complex", chain, "-map", "[v]",
  "-c:v", "libx264", "-preset", "slow", "-crf", "27", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", OUT]);
rmSync(tmp, { recursive: true, force: true });
console.log(`\n✓ ${OUT} · ${t.toFixed(1)}s · ${parts.length} shots`);
