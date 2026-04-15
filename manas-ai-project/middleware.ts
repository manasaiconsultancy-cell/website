import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Next.js Middleware
 *
 * Runs at the edge BEFORE your pages/API routes.
 * Handles:
 *  - Blocking access to sensitive file paths
 *  - Adding security headers on API routes
 *  - Canonical domain redirect (www vs non-www)
 */

// Paths that should never be accessible
const BLOCKED_PATHS = [
  "/.env",
  "/.git",
  "/wp-admin",
  "/wp-login",
  "/xmlrpc.php",
  "/wp-content",
  "/wp-includes",
  "/.htaccess",
  "/server-status",
  "/phpmyadmin",
  "/admin.php",
  "/config.php",
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Block access to sensitive paths (scanners/bots probe these)
  const isBlocked = BLOCKED_PATHS.some((blocked) =>
    pathname.toLowerCase().startsWith(blocked)
  );
  if (isBlocked) {
    return new NextResponse(null, { status: 404 });
  }

  // 2. Block requests to hidden files/directories (dotfiles)
  if (pathname.startsWith("/.") && pathname !== "/.well-known") {
    return new NextResponse(null, { status: 404 });
  }

  // 3. Canonical domain redirect
  //    Uncomment and adjust once you decide www vs non-www:
  //
  // const host = request.headers.get("host") || "";
  // if (host === "manasaiconsultancy.com") {
  //   const url = request.nextUrl.clone();
  //   url.host = "www.manasaiconsultancy.com";
  //   return NextResponse.redirect(url, 301);
  // }

  // 4. Continue to the page/API route
  const response = NextResponse.next();

  // 5. Add extra security headers for API routes
  if (pathname.startsWith("/api/")) {
    response.headers.set("X-Content-Type-Options", "nosniff");
    response.headers.set("Cache-Control", "no-store, max-age=0");
  }

  return response;
}

export const config = {
  // Run middleware on all routes except static assets and Next internals
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|logo.png|og-image.png|robots.txt|sitemap.xml).*)",
  ],
};
