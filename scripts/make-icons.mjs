// Generates the PWA icons into /public/icons. Run: npm run icons
import sharp from "sharp";
import { mkdirSync } from "node:fs";

mkdirSync("public/icons", { recursive: true });
const mark = (pad) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="#FAF7F2"/>
  <g transform="translate(256 262) scale(${pad})">
    <path d="M-96 150 V-20 A96 96 0 0 1 96 -20 V150 Z" fill="none" stroke="#C88F8D" stroke-width="9"/>
    <path d="M-62 150 V-14 A62 62 0 0 1 62 -14 V150 Z" fill="#E8DCCB"/>
    <circle cx="0" cy="-8" r="9" fill="#C88F8D"/>
  </g>
</svg>`;
const out = async (name, size, pad) =>
  sharp(Buffer.from(mark(pad))).resize(size, size).png().toFile(`public/icons/${name}`);
await out("icon-192.png", 192, 1);
await out("icon-512.png", 512, 1);
await out("maskable-512.png", 512, 0.78);   // extra safe-zone padding for Android adaptive icons
await out("apple-touch-icon.png", 180, 1);
console.log("icons written");
