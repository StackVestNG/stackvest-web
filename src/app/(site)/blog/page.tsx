import type { Metadata } from "next";
import { BlogHero } from "@/components/blog/blog-hero";
import { BlogList } from "@/components/blog/blog-list";
import { BLOG_POSTS, toSummary } from "@/content/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Guides and tips from StackVest on investing, credit, transfers, bills and taxes, written for Nigerians at home and abroad.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <main className="flex-1 bg-white font-sans text-brand-dark">
      <BlogHero
        eyebrow="Blog"
        title="Money, made clearer"
        description="Plain-English guides on investing, credit, transfers, bills and taxes, to help you make confident money decisions."
      />
      <section data-background="light" aria-label="Posts">
        <BlogList posts={BLOG_POSTS.map(toSummary)} />
      </section>
    </main>
  );
}
