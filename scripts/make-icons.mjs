// Generates the PWA icons into /public/icons. Run: npm run icons
import sharp from "sharp";
import { existsSync, mkdirSync, readdirSync } from "node:fs";

mkdirSync("public/icons", { recursive: true });
// Burgundy field, champagne-gold crescent with a single star. Same mark as the welcome screen.
const mark = (pad, bg = true) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <radialGradient id="b" cx="30%" cy="26%" r="85%"><stop offset="0" stop-color="#F6E7CF"/><stop offset=".45" stop-color="#D9B68C"/><stop offset="1" stop-color="#9C7A52"/></radialGradient>
    <radialGradient id="s" cx="50%" cy="50%" r="50%"><stop offset=".8" stop-color="#4A1F32" stop-opacity="0"/><stop offset="1" stop-color="#4A1F32" stop-opacity=".55"/></radialGradient>
    <mask id="m"><rect width="120" height="120" fill="#000"/><circle cx="58" cy="60" r="44" fill="#fff"/><circle cx="76" cy="50" r="38" fill="#000"/></mask>
  </defs>
  ${bg ? '<rect width="512" height="512" fill="#4A1F32"/>' : ""}
  <g transform="translate(256 256) scale(${3 * pad}) translate(-62 -60)">
    <g mask="url(#m)"><rect width="120" height="120" fill="url(#b)"/><circle cx="76" cy="50" r="46" fill="url(#s)"/></g>
    <path d="M86 78 Q87 87 96 88 Q87 89 86 98 Q85 89 76 88 Q85 87 86 78Z" fill="#D9B68C"/>
  </g>
</svg>`;
const out = async (name, size, pad) =>
  sharp(Buffer.from(mark(pad))).resize(size, size).png().toFile(`public/icons/${name}`);
await out("icon-192.png", 192, 1);
await out("icon-512.png", 512, 1);
await out("maskable-512.png", 512, 0.8);   // extra safe-zone padding for Android adaptive icons
await out("apple-touch-icon.png", 180, 1);
console.log("icons written");

// Android app (mobile/android): launcher icons, adaptive-icon foreground, splash screens.
const RES = "mobile/android/app/src/main/res";
if (existsSync(RES)) {
  const dens = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
  const round = (n) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${n}"><circle cx="${n / 2}" cy="${n / 2}" r="${n / 2}"/></svg>`);
  for (const [d, k] of Object.entries(dens)) {
    const dir = `${RES}/mipmap-${d}`, n = Math.round(48 * k), f = Math.round(108 * k);
    const icon = await sharp(Buffer.from(mark(0.95))).resize(n, n).png().toBuffer();
    await sharp(icon).toFile(`${dir}/ic_launcher.png`);
    await sharp(icon).composite([{ input: round(n), blend: "dest-in" }]).png().toFile(`${dir}/ic_launcher_round.png`);
    await sharp(Buffer.from(mark(0.62, false))).resize(f, f).png().toFile(`${dir}/ic_launcher_foreground.png`);
  }
  // splash: burgundy with the moon in the middle, same sizes as the template's
  for (const dir of readdirSync(RES).filter((x) => x.startsWith("drawable"))) {
    const file = `${RES}/${dir}/splash.png`;
    if (!existsSync(file)) continue;
    const { width, height } = await sharp(file).metadata();
    const m = Math.round(Math.min(width, height) * 0.32);
    const moon = await sharp(Buffer.from(mark(0.9, false))).resize(m, m).png().toBuffer();
    const bg = await sharp({ create: { width, height, channels: 3, background: "#4A1F32" } }).composite([{ input: moon, gravity: "center" }]).png().toBuffer();
    await sharp(bg).toFile(file);
  }
  console.log("android icons + splash written");
}
