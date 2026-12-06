import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";
import { auth, adminConfigured } from "@/lib/auth";

/** Verifies the signed session (not just the cookie's presence). */
const guardAdmin = auth((req) => {
  const isLogin = req.nextUrl.pathname.startsWith("/admin/login");
  if (!req.auth && !isLogin) {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }
  if (req.auth && isLogin) {
    return NextResponse.redirect(new URL("/admin", req.url));
  }
  return NextResponse.next();
});

function notFound(request: NextRequest) {
  return NextResponse.rewrite(new URL("/__admin-disabled", request.url), { status: 404 });
}

export async function proxy(request: NextRequest, event: NextFetchEvent) {
  const { pathname } = request.nextUrl;

  // Admin switched off (no credentials configured): behave as if it doesn't exist.
  if (!adminConfigured()) {
    if (pathname.startsWith("/api/auth")) {
      return NextResponse.json({ message: "Not found" }, { status: 404 });
    }
    return notFound(request);
  }

  if (pathname.startsWith("/api/auth")) return NextResponse.next();

  return (guardAdmin as unknown as (r: NextRequest, e: NextFetchEvent) => Promise<Response>)(request, event);
}

export const config = {
  matcher: ["/admin/:path*", "/api/auth/:path*"],
};
