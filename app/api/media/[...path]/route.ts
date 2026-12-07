import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

// Photos live in /private/photos (NOT /public) and are only served here, behind the session check in proxy.ts.
const ROOT = path.join(process.cwd(), "private", "photos");
const TYPES: Record<string, string> = {
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".avif": "image/avif",
};

export async function GET(_req: Request, ctx: { params: Promise<{ path: string[] }> }) {
  const { path: segs } = await ctx.params;
  const file = path.normalize(path.join(ROOT, ...segs));
  const type = TYPES[path.extname(file).toLowerCase()];
  if (!type || !file.startsWith(ROOT + path.sep)) return new NextResponse("Not found", { status: 404 });
  try {
    const data = await readFile(file);
    return new NextResponse(new Uint8Array(data), {
      headers: { "Content-Type": type, "Cache-Control": "private, max-age=86400", "X-Robots-Tag": "noindex" },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
