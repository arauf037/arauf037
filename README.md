# Our Little World

A private, mobile-first anniversary gift. Next.js · React · TypeScript · Tailwind · Framer Motion · installable PWA.
**Design:** "Warm Editorial Romance". Palette (locked, defined once in `app/globals.css`): Deep Burgundy `#4A1F32`, Wine Plum `#793D55`, Dusty Rose `#C9879B`, Champagne Gold `#D9B68C`, Warm Ivory `#FFF5F0`. Burgundy is used selectively (welcome/unlock, the letter band, the closing); ivory carries everything else so photographs stay prominent. Type: Cormorant Garamond + Inter, Noto Nastaliq Urdu. The gold crescent moon and the rose suitcase/airplane are inline SVGs in `components/ui/Illustrations.tsx`.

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
| Next family trip | `content/trip.ts` | Destination, date, Urdu note, "things to look forward to", photo. Nothing is invented. These are placeholders until you fill them |

Everything marked `✏️` in those files is draft text for you to replace.
Tip for the Urdu text: write it exactly how you'd say it to her. Short and sincere beats poetic.

## 3. Add your photos

1. Put your original photos in `private/originals/` (git-ignored).
2. Run `npm run photos`. This resizes them (max 1600px) **and strips hidden metadata such as GPS location**, writing `.jpg` copies to `private/photos/`.
3. Make sure the file names match the `src` values in the content files (e.g. `hero.jpg`, `family-01.jpg`, `timeline-02a.jpg`, `trip.jpg`), or change the `src` values to your names.

Until a file exists, that spot shows a soft placeholder labelled with the expected file name, so you can see exactly what's missing.
Photos are **not** in `/public`. They're served only through `/api/media/…`, which requires the unlock cookie.

## 4. Privacy

- **Password gate:** every page, photo and API route requires a signed, HttpOnly session cookie (30 days). Without it you only ever see the unlock screen. Enforced server-side in `proxy.ts`. This is real access control, not a hidden URL.
- Set in `.env.local` (and in your host's environment settings when deployed):
  - `ACCESS_PASSWORD`: the "secret word" (case-insensitive). Make it something she can remember.
  - `SESSION_SECRET`: a long random string (`openssl rand -hex 32`).
  If either is missing the site refuses to serve anything.
- Wrong-password attempts are rate-limited (6 tries / 10 min per IP).
- `noindex` everywhere (meta, `X-Robots-Tag`, `robots.txt`), `no-referrer`, no framing, **no analytics, no third-party requests** (fonts are bundled locally).
- The PWA manifest and service worker are public (needed to install) but contain **no personal text**.
- ⚠️ If you push this to GitHub, **make the repository private**. The resized photos in `private/photos/` are part of the repo so they can be deployed.

## 5. Deploy (Vercel is the simplest)

1. Push to a **private** GitHub repo, import it in Vercel.
2. Add `ACCESS_PASSWORD` and `SESSION_SECRET` under Project → Settings → Environment Variables.
3. Deploy. Send her the link (or a QR code of it) and tell her the secret word.

## 6. Install on her Android phone

Open the link in **Chrome → ⋮ menu → "Install app"** (or "Add to Home screen"). It opens full-screen like an app, with its own icon, and previously viewed content works offline.
Regenerate icons any time with `npm run icons`.

## Project map

```
content/      ← all personal text & photo names (edit these)
private/photos/   ← your resized photos (served only behind the password)
components/   ← Welcome, Nav, sections/*, ui/*
app/          ← routes: / (the gift), /unlock, /api/unlock, /api/media/*, manifest, robots
proxy.ts      ← the privacy gate
public/sw.js  ← offline support (no tracking)
```
