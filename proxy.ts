import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_NAME, verifyToken } from "@/lib/session";

// Everything is private except the unlock page/API and the (non-personal) PWA shell files.
const PUBLIC = ["/unlock", "/api/unlock", "/manifest.webmanifest", "/sw.js", "/robots.txt"];

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (PUBLIC.includes(pathname) || pathname.startsWith("/icons/")) return NextResponse.next();

  if (!process.env.ACCESS_PASSWORD || !process.env.SESSION_SECRET) {
    return new NextResponse("Private space is not configured: set ACCESS_PASSWORD and SESSION_SECRET.", { status: 503 });
  }

  const ok = await verifyToken(req.cookies.get(COOKIE_NAME)?.value, process.env.SESSION_SECRET);
  if (ok) return NextResponse.next();

  if (pathname.startsWith("/api/")) return new NextResponse("Unauthorized", { status: 401 });
  return NextResponse.redirect(new URL("/unlock", req.url));
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
