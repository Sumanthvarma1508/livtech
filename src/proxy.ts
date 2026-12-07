import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";
import { auth, adminConfigured } from "@/lib/auth";

/**
 * Redirect to a path on the address the visitor actually used. Behind nginx
 * (TLS terminated there) the URL Next sees is the internal one
 * (http://127.0.0.1:3000), so rebuild the public origin from the forwarded headers.
 */
function redirect(req: NextRequest, pathname: string) {
  const h = req.headers;
  const proto = h.get("x-forwarded-proto")?.split(",")[0]?.trim() || req.nextUrl.protocol.replace(":", "");
  const host = h.get("x-forwarded-host")?.split(",")[0]?.trim() || h.get("host") || req.nextUrl.host;
  return NextResponse.redirect(new URL(pathname, `${proto}://${host}`), 307);
}

/** Verifies the signed session (not just the cookie's presence). */
const guardAdmin = auth((req) => {
  const isLogin = req.nextUrl.pathname.startsWith("/admin/login");
  if (!req.auth && !isLogin) return redirect(req, "/admin/login");
  if (req.auth && isLogin) return redirect(req, "/admin");
  return NextResponse.next();
});

export async function proxy(request: NextRequest, event: NextFetchEvent) {
  const { pathname } = request.nextUrl;

  if (!adminConfigured()) {
    // Admin switched off: the auth API is gone, and the admin layout renders the 404 page.
    if (pathname.startsWith("/api/auth")) {
      return NextResponse.json({ message: "Not found" }, { status: 404 });
    }
    return NextResponse.next();
  }

  if (pathname.startsWith("/api/auth")) return NextResponse.next();

  return (guardAdmin as unknown as (r: NextRequest, e: NextFetchEvent) => Promise<Response>)(request, event);
}

export const config = {
  matcher: ["/admin/:path*", "/api/auth/:path*"],
};
