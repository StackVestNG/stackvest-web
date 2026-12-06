/**
 * Every published post's address, /blog/<slug>. Kept separate from the
 * posts so the proxy can check addresses without loading the articles.
 * index.ts checks this list matches the posts.
 */
export const BLOG_SLUGS: readonly string[] = [
  "stocks-vs-etfs",
  "reading-your-credit-report",
  "receiving-money-from-abroad",
  "paying-bills-on-time",
  "tax-basics-for-freelancers",
  "building-an-emergency-fund",
];
