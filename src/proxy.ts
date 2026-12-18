import { NextResponse, type NextRequest } from "next/server";
import { events } from "@/content/events";

const slugs = new Set(events.map((e) => e.slug));

/**
 * Unknown event slugs must return a real 404 (PRD AC13.3). With Cache
 * Components the page shell streams before notFound() runs, which would send
 * 200, so we catch unknown slugs here and rewrite to a path that 404s.
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (slug && !slugs.has(slug)) {
    return NextResponse.rewrite(new URL("/__not-found", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/events/:slug",
};
