// Resize + strip metadata (incl. GPS location!) from your originals.
// Put originals in private/originals, run `npm run photos`, resized copies land in private/photos.
import sharp from "sharp";
import { readdirSync, mkdirSync } from "node:fs";
import path from "node:path";

const IN = "private/originals", OUT = "private/photos";
mkdirSync(IN, { recursive: true }); mkdirSync(OUT, { recursive: true });
const files = readdirSync(IN).filter((f) => /\.(jpe?g|png|webp|heic)$/i.test(f));
if (!files.length) console.log(`No images in ${IN}`);
for (const f of files) {
  const name = path.parse(f).name + ".jpg";
  await sharp(path.join(IN, f)).rotate().resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(OUT, name));   // metadata is dropped by default
  console.log("✓", f, "→", name);
}
