import { open, stat } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

// Photos (/private/photos) and the film's song (/private/media) live outside /public and are only
// served here, behind the session check in proxy.ts.
const ROOTS = [path.join(process.cwd(), "private", "photos"), path.join(process.cwd(), "private", "media")];
const TYPES: Record<string, string> = {
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".avif": "image/avif",
  ".json": "application/json", ".mp3": "audio/mpeg", ".m4a": "audio/mp4", ".aac": "audio/aac", ".ogg": "audio/ogg", ".mp4": "video/mp4",
};
const HEAD = { "Cache-Control": "private, max-age=86400", "X-Robots-Tag": "noindex", "Accept-Ranges": "bytes" };

async function locate(segs: string[]) {
  for (const root of ROOTS) {
    const file = path.normalize(path.join(root, ...segs));
    if (!file.startsWith(root + path.sep)) return null;
    try { const s = await stat(file); if (s.isFile()) return { file, size: s.size }; } catch { /* try next */ }
  }
  return null;
}

export async function GET(req: Request, ctx: { params: Promise<{ path: string[] }> }) {
  const { path: segs } = await ctx.params;
  const type = TYPES[path.extname(segs.at(-1) ?? "").toLowerCase()];
  const hit = type ? await locate(segs) : null;
  if (!type || !hit) return new NextResponse("Not found", { status: 404 });

  // Range requests let the audio/video element seek and start quickly on phones.
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get("range") ?? "");
  let start = 0, end = hit.size - 1, status = 200;
  if (m && (m[1] || m[2])) {
    start = m[1] ? Number(m[1]) : Math.max(0, hit.size - Number(m[2]));
    end = m[1] && m[2] ? Math.min(Number(m[2]), hit.size - 1) : hit.size - 1;
    if (start > end || start >= hit.size) {
      return new NextResponse(null, { status: 416, headers: { "Content-Range": `bytes */${hit.size}` } });
    }
    status = 206;
  }
  const fh = await open(hit.file, "r");
  try {
    const buf = Buffer.alloc(end - start + 1);
    await fh.read(buf, 0, buf.length, start);
    const headers: Record<string, string> = { ...HEAD, "Content-Type": type, "Content-Length": String(buf.length) };
    if (status === 206) headers["Content-Range"] = `bytes ${start}-${end}/${hit.size}`;
    return new NextResponse(new Uint8Array(buf), { status, headers });
  } finally {
    await fh.close();
  }
}
