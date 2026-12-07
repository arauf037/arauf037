# Our Little World

A private, mobile-first anniversary gift. Next.js · React · TypeScript · Tailwind · Framer Motion · installable PWA.
**Design:** "Warm Editorial Romance". Palette (locked, defined once in `app/globals.css`): Deep Burgundy `#4A1F32`, Wine Plum `#793D55`, Dusty Rose `#C9879B`, Champagne Gold `#D9B68C`, Warm Ivory `#FFF5F0`. Nothing sits on a flat colour: dark chapters are **velvet** (burgundy → plum with a soft sheen) or **night**, light chapters are **linen**, **blush** or **paper**, and every one carries a faint motif, either a gold *khatam* lattice or a rose floral lattice. Gold details are **foil** (gradient + highlight). Photos sit in ivory **prints**. All of it is defined once in `app/globals.css`, with the SVG ornaments (3D crescent moon, stars, interlocked rings, sprigs, wax seal, Kaaba) in `components/ui/Ornaments.tsx`. Type: Cormorant Garamond + Inter, Noto Nastaliq Urdu (Urdu), Amiri (Arabic).

English is used for navigation/headings; Urdu (RTL) for the personal words. **All personal content lives in `/content`. You never need to touch a component.**

---

## 1. Run it

```bash
npm install
cp .env.example .env.local     # then edit both values (see "Privacy")
npm run dev                    # http://localhost:3000
```
Open it at phone width (Chrome DevTools → device toolbar → 360 / 390 / 412 px).

## 2. Replace the content

| What | File | Notes |
|---|---|---|
| Welcome screen, unlock screen, closing line | `content/site.ts` | Hero photo, hint for the secret word, closing Urdu line, sign-off |
| Timeline ("Little moments, big memories") | `content/timeline.ts` | Add/remove entries. `layout`: `wide` · `pair` · `portrait` · `quote` (text only). Urdu caption optional |
| **The Urdu letter** | `content/letter.ts` | One string per paragraph in `paragraphs`. Also the date, sign-off and your name |
| "Things I don't always say" cards | `content/messages.ts` | English `label` on the closed card, short Urdu `urdu` revealed on tap |
| Family gallery | `content/gallery.ts` | Add/remove photos; mixed `ratio` values create the editorial rhythm |
| **Our film** | `content/film.ts` | Song file + title/artist, seconds per photo, the photo list (by default: hero → timeline → gallery) |
| Hajj dua ("One prayer, for next year") | `content/dua.ts` | Talbiyah, Urdu dua, the "Say Ameen together" button, the season label |
| Dates | `content/site.ts` | `weddingDate` / `anniversaryDate` drive "8 years · 2,922 days" everywhere |

Everything marked `✏️` in those files is draft text for you to replace.
Tip for the Urdu text: write it exactly how you'd say it to her. Short and sincere beats poetic.

## 3. Add your photos

1. Put your original photos in `private/originals/` (git-ignored).
2. Run `npm run photos`. This resizes them (max 1600px) **and strips hidden metadata such as GPS location**, writing `.jpg` copies to `private/photos/`.
3. Make sure the file names match the `src` values in the content files (e.g. `hero.jpg`, `family-01.jpg`, `timeline-02a.jpg`), or change the `src` values to your names.

Until a file exists, that spot shows a soft placeholder labelled with the expected file name, so you can see exactly what's missing.
Photos are **not** in `/public`. They're served only through `/api/media/…`, which requires the unlock cookie.

## 4. Our film 🎬 (photos + your song)

The **Film** chapter plays a short movie of your photos: a title card, each photo drifting slowly (Ken Burns) with its caption, soft cross-fades, an end card, and your song fading in and out. It's tap-to-pause, with mute/close buttons.

1. **Add the song:** put the audio file at `private/media/our-song.mp3` (`.m4a`/`.aac`/`.ogg` work too: change `song.src`). Fill in `title` / `artist` in `content/film.ts`. If the song has a long intro, set `startAt` (seconds).
   *Use a copy of the song you own (bought/downloaded legally), and keep it private: it is served only behind the password, like the photos. Don't post the film publicly with a commercial song in it.*
2. **Length:** about `secondsPerPhoto × number of photos + 10s`. Pick photos so it roughly matches the part of the song you love (e.g. 20 photos × 4.5s ≈ 1:40).
3. **Also as a video file:** `npm run film` renders the same film to `private/film/our-little-world.mp4` (1080×1920, phone-shaped, with the song). Use it to keep or to send to her on WhatsApp on the day. Needs [ffmpeg](https://ffmpeg.org) (`winget install ffmpeg` / `brew install ffmpeg`) and Node 22.13+. The MP4 is git-ignored and never deployed.

## 5. Privacy

- **Password gate:** every page, photo and API route requires a signed, HttpOnly session cookie (30 days). Without it you only ever see the unlock screen. Enforced server-side in `proxy.ts`. This is real access control, not a hidden URL.
- Set in `.env.local` (and in your host's environment settings when deployed):
  - `ACCESS_PASSWORD`: the "secret word" (case-insensitive). Make it something she can remember.
  - `SESSION_SECRET`: a long random string (`openssl rand -hex 32`).
  If either is missing the site refuses to serve anything.
- Wrong-password attempts are rate-limited (6 tries / 10 min per IP).
- `noindex` everywhere (meta, `X-Robots-Tag`, `robots.txt`), `no-referrer`, no framing, **no analytics, no third-party requests** (fonts are bundled locally).
- The PWA manifest and service worker are public (needed to install) but contain **no personal text**.
- ⚠️ If you push this to GitHub, **make the repository private**. The resized photos in `private/photos/` (and the song in `private/media/`) are part of the repo so they can be deployed.

## 6. Deploy (Vercel is the simplest)

1. Push to a **private** GitHub repo, import it in Vercel.
2. Add `ACCESS_PASSWORD` and `SESSION_SECRET` under Project → Settings → Environment Variables.
3. Deploy. Send her the link (or a QR code of it) and tell her the secret word.

## 7. Install on her Android phone

Open the link in **Chrome → ⋮ menu → "Install app"** (or "Add to Home screen"). It opens full-screen like an app, with its own icon, and previously viewed content works offline.
Regenerate icons any time with `npm run icons`.

## Project map

```
content/      ← all personal text & photo names (edit these)
private/photos/   ← your resized photos (served only behind the password)
private/media/    ← the song for the film (served only behind the password)
private/film/     ← `npm run film` output (git-ignored)
scripts/      ← photos (resize + strip GPS), icons, film (MP4 export)
components/   ← Welcome, Nav, sections/*, film/FilmPlayer, ui/Ornaments
app/          ← routes: / (the gift), /unlock, /api/unlock, /api/media/*, manifest, robots
proxy.ts      ← the privacy gate
public/sw.js  ← offline support (no tracking)
```
