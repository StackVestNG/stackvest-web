import { NextResponse, type NextRequest } from "next/server";
import { BLOG_SLUGS } from "@/content/blog/slugs";
import { ROLE_SLUGS } from "@/content/careers/slugs";

/** The real pages under each section that has its own pages. */
const KNOWN_SLUGS: Readonly<Record<string, readonly string[]>> = {
  blog: BLOG_SLUGS,
  careers: ROLE_SLUGS,
};

/**
 * Sends unknown blog post and job addresses to the full-screen 404 page,
 * which sits outside the site layout, so it shows without the navbar and
 * footer and with a real 404 status.
 */
/** The decoded slug, or null if the address is badly encoded. */
function decodeSlug(rawSlug: string): string | null {
  try {
    return decodeURIComponent(rawSlug);
  } catch {
    return null;
  }
}

export function proxy(request: NextRequest) {
  const [, section = "", rawSlug = ""] = request.nextUrl.pathname.split("/");
  const slug = decodeSlug(rawSlug);
  if (slug === null) {
    return NextResponse.rewrite(new URL("/404", request.url));
  }
  const known = KNOWN_SLUGS[section] ?? [];
  // Leave files alone (anything with an extension), and real pages.
  if (slug.includes(".") || known.includes(slug)) {
    return NextResponse.next();
  }
  return NextResponse.rewrite(new URL("/404", request.url));
}

export const config = {
  matcher: ["/blog/:slug", "/careers/:slug"],
};
