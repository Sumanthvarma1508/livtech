/**
 * Routes rendered with the cream / orange immersive theme. They ship their own
 * navigation and footer (components/home), so the legacy Navbar/Footer hide there.
 */
export const THEMED_ROUTES = ["/", "/contact"] as const;

export function isThemedRoute(pathname: string | null) {
  return !!pathname && (THEMED_ROUTES as readonly string[]).includes(pathname);
}

/** The admin dashboard has its own shell; no public-site chrome there. */
export function isAdminRoute(pathname: string | null) {
  return !!pathname && (pathname === "/admin" || pathname.startsWith("/admin/"));
}

/** Legacy Navbar/Footer are hidden on themed routes and in the admin. */
export function hidesLegacyChrome(pathname: string | null) {
  return isThemedRoute(pathname) || isAdminRoute(pathname);
}
