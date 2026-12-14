import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/session";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Static files and API routes pass straight through.
  if (pathname.startsWith("/_next") || pathname.startsWith("/api") || pathname.startsWith("/static") || pathname.includes(".")) {
    return NextResponse.next();
  }

  const isAdmin = await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);

  if (pathname.startsWith("/admin")) {
    if (pathname === "/admin/login") {
      return isAdmin ? NextResponse.redirect(new URL("/admin", request.url)) : NextResponse.next();
    }
    if (!isAdmin) {
      const res = NextResponse.redirect(new URL("/admin/login", request.url));
      res.cookies.delete(SESSION_COOKIE); // drop forged or expired tokens
      return res;
    }
    return NextResponse.next();
  }

  // Admins can browse the site while it is in maintenance mode.
  if (isAdmin) return NextResponse.next();

  try {
    const res = await fetch(new URL("/api/maintenance-check", request.url), { cache: "no-store" });
    const data = await res.json();
    if (data.isMaintenance) {
      return pathname === "/maintenance" ? NextResponse.next() : NextResponse.rewrite(new URL("/maintenance", request.url));
    }
  } catch (error) {
    console.error("Maintenance check failed:", error);
  }

  if (pathname === "/maintenance") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
