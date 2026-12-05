import type { MetadataRoute } from "next";
import { canIndexLegalPage, type LegalPageName } from "@/config/legal";
import { SITE_URL } from "@/config/site";
import { BLOG_POSTS } from "@/content/blog";

interface SitemapPage {
  readonly path: string;
  readonly priority: number;
}

/** Only pages that exist. Add the service pages and Careers once built. */
const PAGES: readonly SitemapPage[] = [
  { path: "/", priority: 1 },
  { path: "/about", priority: 0.8 },
  { path: "/blog", priority: 0.7 },
  { path: "/faqs", priority: 0.7 },
  { path: "/contact", priority: 0.6 },
  { path: "/feedback", priority: 0.4 },
  { path: "/feedback/report-a-problem", priority: 0.4 },
];

const LEGAL_PAGES: readonly LegalPageName[] = ["terms", "privacy", "aml"];

export default function sitemap(): MetadataRoute.Sitemap {
  // Legal pages are listed only once they're approved and complete.
  const legal = LEGAL_PAGES.filter(canIndexLegalPage).map((page) => ({
    path: `/${page}`,
    priority: 0.3,
  }));

  const posts = BLOG_POSTS.map(({ slug }) => ({
    path: `/blog/${slug}`,
    priority: 0.6,
  }));

  return [...PAGES, ...posts, ...legal].map(({ path, priority }) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    priority,
  }));
}
