import { NextResponse, type NextRequest } from "next/server";

/**
 * URLs on the original ASP.NET site were case-insensitive (/About worked). Here every page lives at a
 * lowercase URL, so mixed-case requests get a 301 to the canonical lowercase address (no duplicate content).
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const lower = pathname.toLowerCase();
  if (lower !== pathname) {
    const url = request.nextUrl.clone();
    url.pathname = lower;
    url.search = search;
    return NextResponse.redirect(url, 301);
  }
  return NextResponse.next();
}

export const config = {
  // Only page-like paths: skip Next.js internals, static files and metadata routes.
  matcher: ["/((?!_next/|img/|favicon\\.ico|robots\\.txt|sitemap\\.xml|.*\\.[a-zA-Z0-9]+$).*)"],
};
