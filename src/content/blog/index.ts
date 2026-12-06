import { READING_YOUR_CREDIT_REPORT } from "./posts/reading-your-credit-report";
import { RECEIVING_MONEY_FROM_ABROAD } from "./posts/receiving-money-from-abroad";
import { STOCKS_VS_ETFS } from "./posts/stocks-vs-etfs";
import { BUILDING_AN_EMERGENCY_FUND } from "./posts/building-an-emergency-fund";
import { PAYING_BILLS_ON_TIME } from "./posts/paying-bills-on-time";
import { TAX_BASICS_FOR_FREELANCERS } from "./posts/tax-basics-for-freelancers";
import { BLOG_SLUGS } from "./slugs";
import type { BlogPost, BlogPostSummary } from "./types";

/** To add a post, create a file in ./posts and list it here. */
const POSTS: readonly BlogPost[] = [
  STOCKS_VS_ETFS,
  READING_YOUR_CREDIT_REPORT,
  RECEIVING_MONEY_FROM_ABROAD,
  PAYING_BILLS_ON_TIME,
  TAX_BASICS_FOR_FREELANCERS,
  BUILDING_AN_EMERGENCY_FUND,
];

/** Newest first. Posts published on the same day keep the order above. */
export const BLOG_POSTS: readonly BlogPost[] = [...POSTS].sort((a, b) =>
  b.publishedOn.localeCompare(a.publishedOn),
);

const missingSlugs = POSTS.filter(({ slug }) => !BLOG_SLUGS.includes(slug));
if (missingSlugs.length > 0 || BLOG_SLUGS.length !== POSTS.length) {
  throw new Error(
    "src/content/blog/slugs.ts doesn't match the posts. Add or remove the post's slug there too.",
  );
}

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

/** Drops the article text, which the browser doesn't need for the list. */
export function toSummary(post: BlogPost): BlogPostSummary {
  const {
    slug,
    title,
    description,
    category,
    publishedOn,
    readingMinutes,
    image,
  } = post;
  return {
    slug,
    title,
    description,
    category,
    publishedOn,
    readingMinutes,
    image,
  };
}

export { formatPostDate } from "./format";
export type {
  BlogCategory,
  BlogPost,
  BlogPostSummary,
  BlogSection,
} from "./types";
