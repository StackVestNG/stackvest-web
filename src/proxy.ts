import { NextResponse, type NextRequest } from "next/server";
import { BLOG_SLUGS } from "@/content/blog/slugs";

/**
 * Sends unknown blog post addresses to the full-screen 404 page, which sits
 * outside the site layout, so it shows without the navbar and footer and
 * with a real 404 status.
 */
export function proxy(request: NextRequest) {
  const slug = decodeURIComponent(request.nextUrl.pathname.split("/")[2] ?? "");
  // Leave files alone (anything with an extension), and real posts.
  if (slug.includes(".") || BLOG_SLUGS.includes(slug)) {
    return NextResponse.next();
  }
  return NextResponse.rewrite(new URL("/404", request.url));
}

export const config = {
  matcher: "/blog/:slug",
};
