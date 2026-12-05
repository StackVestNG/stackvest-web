import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CallToAction } from "@/components/about/about-sections";
import { PostCard } from "@/components/blog/post-card";
import { PostCover } from "@/components/blog/post-cover";
import { PostMeta } from "@/components/blog/post-meta";
import { PROSE } from "@/components/prose";
import { SITE_NAME, SITE_URL } from "@/config/site";
import { BLOG_POSTS, getPost, toSummary, type BlogPost } from "@/content/blog";

/** Headings inside a post's body. */
const ARTICLE = `${PROSE} text-lg [&_h2]:pt-6 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-brand-dark md:[&_h2]:text-3xl`;

const MORE_POSTS = 3;

export function generateStaticParams() {
  return BLOG_POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  // Also called here so search engines, which wait for metadata, get a 404.
  if (!post) notFound();

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      publishedTime: post.publishedOn,
      ...(post.image && {
        images: [{ url: post.image.src, alt: post.image.alt }],
      }),
    },
  };
}

/** Lets search engines show the post as an article. */
function articleData(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedOn,
    url: `${SITE_URL}/blog/${post.slug}`,
    ...(post.image && { image: `${SITE_URL}${post.image.src}` }),
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export default async function BlogPostPage({
  params,
}: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const morePosts = BLOG_POSTS.filter(({ slug }) => slug !== post.slug).slice(
    0,
    MORE_POSTS,
  );

  return (
    <main
      data-background="light"
      className="flex-1 bg-white font-sans text-brand-dark"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleData(post)).replace(/</g, "\\u003c"),
        }}
      />
      <article className="mx-auto max-w-3xl px-6 pb-16 pt-36 md:pb-24 md:pt-44">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 rounded-full font-medium text-brand-dark/75 transition-colors hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          All posts
        </Link>
        <PostMeta post={post} className="mt-10 text-brand-dark/70" />
        <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight md:text-6xl">
          {post.title}
        </h1>
        <p className="mt-6 text-pretty text-xl text-brand-dark/80">
          {post.description}
        </p>
        <PostCover
          post={post}
          sizes="(min-width: 768px) 720px, 100vw"
          isPriority
          className="mt-10 aspect-[16/9] rounded-3xl"
        />
        <div className={`mt-12 ${ARTICLE}`}>{post.body}</div>
        <p className="mt-12 rounded-2xl bg-[#f5f5f5] p-5 text-sm text-brand-dark/75">
          This article is general information, not financial advice. Think about
          your own situation, and get independent advice if you’re unsure.
        </p>
      </article>

      {morePosts.length > 0 && (
        <section
          aria-labelledby="more-posts"
          className="border-t border-brand-dark/10"
        >
          <div className="mx-auto max-w-7xl px-6 py-16 md:py-24 lg:px-8">
            <h2
              id="more-posts"
              className="text-3xl font-semibold tracking-tight md:text-4xl"
            >
              Keep reading
            </h2>
            <ul className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {morePosts.map((other) => (
                <li key={other.slug} className="flex">
                  <PostCard post={toSummary(other)} headingLevel="h3" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <CallToAction />
    </main>
  );
}
