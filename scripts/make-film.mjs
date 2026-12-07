// Renders "Our film" as a vertical MP4 (1080×1920, phone-sized) from the same photos + song the app uses.
//   npm run film            → private/film/our-little-world.mp4
// Needs ffmpeg on your PATH (https://ffmpeg.org — on Windows: `winget install ffmpeg`, on macOS: `brew install ffmpeg`).
// Everything is read from content/film.ts; the output stays in private/film (git-ignored). Keep it private.
import sharp from "sharp";
import { stripTypeScriptTypes } from "node:module";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import zlib from "node:zlib";

const W = 1080, H = 1920, FPS = 30;
const TITLE_S = 4.5, END_S = 7, FADE_S = 1.2;
const C = { burgundy: "#4A1F32", plum: "#793D55", rose: "#C9879B", gold: "#D9B68C", ivory: "#FFF5F0", night: "#2E1220" };
const OUT_DIR = "private/film", OUT = path.join(OUT_DIR, "our-little-world.mp4");

if (spawnSync("ffmpeg", ["-version"]).status !== 0) {
  console.error("ffmpeg was not found. Install it first (Windows: winget install ffmpeg · macOS: brew install ffmpeg).");
  process.exit(1);
}

const tmp = mkdtempSync(path.join(tmpdir(), "olw-film-"));

async function main() {
  const { film, site } = await loadContent();
  const fonts = loadFonts();

  const photos = film.photos.filter((p) => {
    const ok = existsSync(path.join("private/photos", p.src));
    if (!ok) console.log(`  skip  ${p.src} (not in private/photos)`);
    return ok;
  });
  if (!photos.length) {
    console.error("No photos found in private/photos. Add your photos (npm run photos) and try again.");
    process.exit(1);
  }

  // 1) Draw every card as a still (title, one per photo, end)
  const clips = [];
  clips.push({ file: await titleCard(film, site, fonts), seconds: TITLE_S, still: true });
  for (const [i, p] of photos.entries()) {
    clips.push({ file: await photoCard(p, i, fonts), seconds: film.secondsPerPhoto, still: false, i });
    process.stdout.write(`\r  drew ${i + 1}/${photos.length} photos`);
  }
  console.log();
  clips.push({ file: await endCard(film, site, fonts), seconds: END_S, still: true });

  // 2) ffmpeg: slow Ken Burns on each photo, cross-fades between all cards, the song faded in and out
  const total = clips.reduce((s, c) => s + c.seconds, 0) - FADE_S * (clips.length - 1);
  const args = ["-y", "-hide_banner", "-loglevel", "error", "-stats"];
  for (const c of clips) args.push("-i", c.file);

  const song = path.join("private/media", film.song.src);
  const hasSong = film.song.src && existsSync(song);
  if (hasSong) args.push("-ss", String(film.song.startAt ?? 0), "-i", song);
  else console.log(`  note  no song at ${song}, the film will be silent`);

  const f = [];
  clips.forEach((c, i) => {
    const n = Math.round(c.seconds * FPS);
    f.push(`[${i}:v]scale=${W * 2}:${H * 2},${kenBurns(c, n)},format=yuv420p,setsar=1[v${i}]`);
  });
  let last = "v0", offset = 0;
  for (let i = 1; i < clips.length; i++) {
    offset += clips[i - 1].seconds - FADE_S;
    f.push(`[${last}][v${i}]xfade=transition=fade:duration=${FADE_S}:offset=${offset.toFixed(3)}[x${i}]`);
    last = `x${i}`;
  }
  if (hasSong) {
    const a = clips.length;
    f.push(`[${a}:a]atrim=0:${total.toFixed(3)},asetpts=PTS-STARTPTS,afade=t=in:d=2.5,afade=t=out:st=${(total - 4).toFixed(3)}:d=4,volume=0.9[a]`);
  }
  args.push("-filter_complex", f.join(";"), "-map", `[${last}]`);
  if (hasSong) args.push("-map", "[a]", "-c:a", "aac", "-b:a", "192k");
  args.push("-t", total.toFixed(3), "-r", String(FPS), "-c:v", "libx264", "-preset", "medium", "-crf", "20",
    "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-map_metadata", "-1", OUT);

  mkdirSync(OUT_DIR, { recursive: true });
  console.log(`  rendering ${photos.length} photos · ${fmt(total)} …`);
  const r = spawnSync("ffmpeg", args, { stdio: "inherit" });
  if (r.status !== 0) process.exit(r.status ?? 1);
  console.log(`✓ ${OUT}  (${fmt(total)})`);
}

/* ---------------------------------------------------------------- motion */

// A slow push-in / pull-out with a gentle drift; alternates per photo. Title & end cards just breathe a little.
function kenBurns(c, n) {
  const z = (from, to) => `${from}+(${to}-${from})*on/${n}`;
  const moves = [
    { z: z(1, 1.08), x: "iw/2-(iw/zoom/2)", y: "ih/2-(ih/zoom/2)" },
    { z: z(1.08, 1), x: "iw/2-(iw/zoom/2)", y: "ih/2-(ih/zoom/2)" },
    { z: z(1.02, 1.09), x: `(iw-iw/zoom)*on/${n}`, y: "ih/2-(ih/zoom/2)" },
    { z: z(1.09, 1.02), x: "iw/2-(iw/zoom/2)", y: `(ih-ih/zoom)*(1-on/${n})` },
  ];
  const m = c.still ? { z: z(1, 1.03), x: "iw/2-(iw/zoom/2)", y: "ih/2-(ih/zoom/2)" } : moves[c.i % moves.length];
  return `zoompan=z='${m.z}':x='${m.x}':y='${m.y}':d=${n}:s=${W}x${H}:fps=${FPS}`;
}

/* ----------------------------------------------------------------- cards */

const velvet = () => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="g" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="${C.plum}"/><stop offset=".55" stop-color="${C.burgundy}"/><stop offset="1" stop-color="${C.night}"/></radialGradient>
    <pattern id="k" width="120" height="120" patternUnits="userSpaceOnUse"><path d="M60 8 L112 60 L60 112 L8 60 Z M60 30 L90 60 L60 90 L30 60 Z" fill="none" stroke="${C.gold}" stroke-width="1.4" opacity=".09"/></pattern>
    <radialGradient id="m" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <mask id="mk"><rect width="100%" height="100%" fill="url(#m)"/></mask>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <rect width="100%" height="100%" fill="url(#k)" mask="url(#mk)"/>
  ${stars([[180, 300, 7], [880, 420, 9], [140, 1500, 6], [930, 1620, 8], [520, 230, 5], [760, 1350, 5]])}
</svg>`);

const stars = (list) => list.map(([x, y, s]) =>
  `<path transform="translate(${x} ${y})" d="M0 ${-s * 2} Q0 0 ${s * 2} 0 Q0 0 0 ${s * 2} Q0 0 ${-s * 2} 0 Q0 0 0 ${-s * 2}Z" fill="${C.gold}" opacity=".8"/>`).join("");

const moon = (size) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100">
  <defs><linearGradient id="f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F3DDB8"/><stop offset=".5" stop-color="${C.gold}"/><stop offset="1" stop-color="#9C7448"/></linearGradient></defs>
  <path d="M62 8 A42 42 0 1 0 92 70 A34 34 0 1 1 62 8 Z" fill="url(#f)"/>
</svg>`);

const rule = (w) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="40">
  <line x1="0" y1="20" x2="${w / 2 - 40}" y2="20" stroke="${C.gold}" stroke-opacity=".6" stroke-width="2"/>
  <line x1="${w / 2 + 40}" y1="20" x2="${w}" y2="20" stroke="${C.gold}" stroke-opacity=".6" stroke-width="2"/>
  <circle cx="${w / 2 - 9}" cy="20" r="12" fill="none" stroke="${C.gold}" stroke-width="2.4"/>
  <circle cx="${w / 2 + 9}" cy="20" r="12" fill="none" stroke="${C.gold}" stroke-width="2.4"/>
</svg>`);

async function titleCard(film, site, fonts) {
  const [a, b, c] = await Promise.all([
    text("Our", fonts.serif, 132, C.ivory), text("Little", fonts.serifItalic, 132, C.gold), text("World", fonts.serif, 132, C.ivory),
  ]);
  const title = await row([a, b, c], 30);
  const sub = await text(film.subtitle, fonts.serifItalic, 58, C.rose);
  const eyebrow = await text(spaced(site.weddingDate.split("-").reverse().join(" · ")), fonts.sans, 30, C.gold);
  return still("title", [
    { input: moon(220), top: 560, left: (W - 220) / 2 },
    { input: eyebrow.data, top: 860, left: center(eyebrow) },
    { input: title.data, top: 930, left: center(title) },
    { input: rule(420), top: 1110, left: (W - 420) / 2 },
    { input: sub.data, top: 1180, left: center(sub) },
  ]);
}

async function endCard(film, site, fonts) {
  const line = await text(film.endLine, fonts.serifItalic, 96, C.ivory, W - 160);
  const sig = await text(spaced(site.closing.signature.toUpperCase()), fonts.sans, 28, C.rose, W - 160);
  const top = 1000;
  return still("end", [
    { input: moon(260), top: top - 420, left: (W - 260) / 2 },
    { input: line.data, top, left: center(line) },
    { input: rule(420), top: top + line.info.height + 50, left: (W - 420) / 2 },
    { input: sig.data, top: top + line.info.height + 140, left: center(sig) },
  ]);
}

async function photoCard(p, i, fonts) {
  const src = path.join("private/photos", p.src);
  // soft, dark, blurred copy of the photo fills the frame
  const bg = await sharp(src).rotate().resize(W, H, { fit: "cover" }).blur(40).modulate({ brightness: 0.55 }).toBuffer();
  // the photo itself, as a print on an ivory mat with a hairline gold rule
  const maxW = 880, maxH = p.caption ? 1300 : 1420;
  const img = await sharp(src).rotate().resize(maxW, maxH, { fit: "inside" }).toBuffer({ resolveWithObject: true });
  const pad = 26, pw = img.info.width + pad * 2, ph = img.info.height + pad * 2;
  const mat = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${pw}" height="${ph}">
    <rect width="100%" height="100%" fill="${C.ivory}"/>
    <rect x="9" y="9" width="${pw - 18}" height="${ph - 18}" fill="none" stroke="${C.gold}" stroke-width="2"/></svg>`);
  const shadow = await sharp({ create: { width: pw + 120, height: ph + 120, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${pw}" height="${ph}"><rect width="100%" height="100%" fill="#000" fill-opacity=".55"/></svg>`), top: 70, left: 60 }])
    .blur(30).png().toBuffer();

  const cap = p.caption ? await text(p.caption, fonts.serifItalic, 60, C.ivory, W - 160) : null;
  const blockH = ph + (cap ? 60 + cap.info.height : 0);
  const top = Math.round((H - blockH) / 2), left = Math.round((W - pw) / 2);
  const vignette = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><radialGradient id="v" r="75%"><stop offset=".45" stop-color="${C.night}" stop-opacity="0"/><stop offset="1" stop-color="${C.night}" stop-opacity=".85"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#v)"/></svg>`);

  const layers = [
    { input: vignette, top: 0, left: 0 },
    { input: shadow, top: top - 60, left: left - 60 },
    { input: mat, top, left },
    { input: img.data, top: top + pad, left: left + pad },
  ];
  if (cap) layers.push({ input: cap.data, top: top + ph + 60, left: center(cap) });
  const file = path.join(tmp, `photo-${String(i).padStart(3, "0")}.png`);
  await sharp(bg).composite(layers).png().toFile(file);
  return file;
}

async function still(name, layers) {
  const file = path.join(tmp, `${name}.png`);
  await sharp(velvet()).composite(layers).png().toFile(file);
  return file;
}

/* ------------------------------------------------------------------ text */

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const spaced = (s) => s.split("").join(" ");
const center = (t) => Math.round((W - t.info.width) / 2);
const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

function text(str, font, size, color, width) {
  return sharp({
    text: {
      text: `<span foreground="${color}">${esc(str)}</span>`,
      font: `${font.family}, ${font.style} ${size}`, fontfile: font.file, rgba: true, dpi: 72, align: "centre",
      ...(width ? { width, wrap: "word" } : {}),
    },
  }).png().toBuffer({ resolveWithObject: true });
}

async function row(parts, gap = 0) {
  const h = Math.max(...parts.map((p) => p.info.height)), w = parts.reduce((s, p) => s + p.info.width, 0) + gap * (parts.length - 1);
  let x = 0;
  const data = await sharp({ create: { width: w, height: h, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite(parts.map((p) => { const l = { input: p.data, top: h - p.info.height, left: x }; x += p.info.width + gap; return l; }))
    .png().toBuffer();
  return { data, info: { width: w, height: h } };
}

// The app's own fonts (from @fontsource), unpacked from WOFF to TTF so the text renderer can load them.
function loadFonts() {
  const dir = (pkg) => path.join("node_modules/@fontsource", pkg, "files");
  const ttf = (pkg, file) => {
    const out = path.join(tmp, file.replace(/\.woff$/, ".ttf"));
    writeFileSync(out, woffToSfnt(readFileSync(path.join(dir(pkg), file))));
    return out;
  };
  return {
    serif: { family: "Cormorant Garamond Medium", style: "", file: ttf("cormorant-garamond", "cormorant-garamond-latin-500-normal.woff") },
    serifItalic: { family: "Cormorant Garamond Medium", style: "Italic", file: ttf("cormorant-garamond", "cormorant-garamond-latin-500-italic.woff") },
    sans: { family: "Inter Medium", style: "", file: ttf("inter", "inter-latin-500-normal.woff") },
  };
}

function woffToSfnt(buf) {
  if (buf.toString("ascii", 0, 4) !== "wOFF") throw new Error("not a WOFF file");
  const flavor = buf.readUInt32BE(4), n = buf.readUInt16BE(12);
  const tables = [];
  for (let i = 0; i < n; i++) {
    const o = 44 + i * 20;
    const t = { tag: buf.readUInt32BE(o), off: buf.readUInt32BE(o + 4), comp: buf.readUInt32BE(o + 8), orig: buf.readUInt32BE(o + 12), sum: buf.readUInt32BE(o + 16) };
    const raw = buf.subarray(t.off, t.off + t.comp);
    t.data = t.comp < t.orig ? zlib.inflateSync(raw) : raw;
    tables.push(t);
  }
  let pow = 1, log = 0;
  while (pow * 2 <= n) { pow *= 2; log++; }
  const head = Buffer.alloc(12 + n * 16);
  head.writeUInt32BE(flavor, 0); head.writeUInt16BE(n, 4); head.writeUInt16BE(pow * 16, 6); head.writeUInt16BE(log, 8); head.writeUInt16BE(n * 16 - pow * 16, 10);
  const bodies = [];
  let off = head.length;
  tables.forEach((t, i) => {
    const r = 12 + i * 16;
    head.writeUInt32BE(t.tag, r); head.writeUInt32BE(t.sum, r + 4); head.writeUInt32BE(off, r + 8); head.writeUInt32BE(t.data.length, r + 12);
    const padded = Buffer.alloc((t.data.length + 3) & ~3);
    t.data.copy(padded);
    bodies.push(padded); off += padded.length;
  });
  return Buffer.concat([head, ...bodies]);
}

/* --------------------------------------------------------------- content */

// content/*.ts is TypeScript; strip the types (built into Node 22.13+) to a temp folder and import it, so the film always matches the app.
async function loadContent() {
  const out = path.join(tmp, "content");
  mkdirSync(out);
  for (const f of readdirSync("content").filter((f) => f.endsWith(".ts"))) {
    const js = stripTypeScriptTypes(readFileSync(path.join("content", f), "utf8")).replace(/from\s+["'](\.\/[^"']+)["']/g, 'from "$1.mjs"');
    writeFileSync(path.join(out, f.replace(/\.ts$/, ".mjs")), js);
  }
  const { film } = await import(pathToFileURL(path.join(out, "film.mjs")).href);
  const { site } = await import(pathToFileURL(path.join(out, "site.mjs")).href);
  return { film, site };
}

try {
  await main();
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
