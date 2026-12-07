import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_NAME, SESSION_SECONDS, createToken, passwordsMatch } from "@/lib/session";

// Tiny in-memory brute-force brake: 6 tries / 10 minutes per IP.
const tries = new Map<string, { n: number; reset: number }>();

export async function POST(req: NextRequest) {
  const expected = process.env.ACCESS_PASSWORD;
  const secret = process.env.SESSION_SECRET;
  if (!expected || !secret) return NextResponse.json({ ok: false, error: "not-configured" }, { status: 503 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const now = Date.now();
  const rec = tries.get(ip);
  if (rec && rec.reset > now && rec.n >= 6) return NextResponse.json({ ok: false, error: "slow-down" }, { status: 429 });

  let password = "";
  try { password = String((await req.json())?.password ?? ""); } catch { /* ignore */ }

  const good = await passwordsMatch(password.trim().toLowerCase(), expected.trim().toLowerCase());
  if (!good) {
    tries.set(ip, { n: rec && rec.reset > now ? rec.n + 1 : 1, reset: rec && rec.reset > now ? rec.reset : now + 600_000 });
    return NextResponse.json({ ok: false, error: "wrong" }, { status: 401 });
  }

  tries.delete(ip);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_NAME, await createToken(secret), {
    httpOnly: true,
    sameSite: "lax",
    // HTTPS when deployed; plain http only for testing on your own Wi-Fi (npm run phone)
    secure: (req.headers.get("x-forwarded-proto") ?? req.nextUrl.protocol.replace(":", "")) === "https",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
  return res;
}
