import { NextResponse, type NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

/**
 * Cheap optimistic gate: redirects visitors with no session cookie away from
 * signed-in areas. It does NOT validate the session or role — the protected
 * layouts and every server action / route handler do that.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (getSessionCookie(request)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.search = "";
  if (pathname.startsWith("/admin")) {
    if (pathname === "/admin/login") return NextResponse.next();
    url.pathname = "/admin/login";
    url.searchParams.set("redirect", pathname + search);
  } else {
    url.pathname = "/blog/login";
    url.searchParams.set("next", pathname + search);
  }
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/admin/:path*", "/blog/write", "/blog/my-posts"],
};
