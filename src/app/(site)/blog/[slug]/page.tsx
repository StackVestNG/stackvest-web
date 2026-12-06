import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CallToAction } from "@/components/about/about-sections";
import { PostCard } from "@/components/blog/post-card";
import { PostCover } from "@/components/blog/post-cover";
import { PostByline } from "@/components/blog/post-byline";
import { PostContents } from "@/components/blog/post-contents";
import { PROSE } from "@/components/prose";
import { SITE_NAME, SITE_URL } from "@/config/site";
import { BLOG_POSTS, getPost, toSummary, type BlogPost } from "@/content/blog";

const ARTICLE = `${PROSE} text-lg`;

/** The link target for the opening paragraphs. */
const INTRO_ID = "introduction";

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
      <article>
        <header className="mx-auto max-w-7xl px-6 pt-36 md:pt-44 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full font-medium text-brand-dark/75 transition-colors hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            All posts
          </Link>
          <p className="mt-10 text-sm font-semibold uppercase tracking-widest text-brand-dark/70">
            {post.category.label}
          </p>
          <h1 className="mt-4 max-w-4xl text-balance text-5xl font-semibold tracking-tight md:text-7xl">
            {post.title}
          </h1>
          <PostByline post={post} />
        </header>

        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <PostCover
            post={post}
            sizes="(min-width: 1280px) 1216px, 100vw"
            isPriority
            className="mt-10 aspect-[4/3] rounded-3xl sm:aspect-[2/1]"
          />
        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-10 px-6 pb-16 pt-12 md:pb-24 md:pt-16 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-16 lg:px-8">
          <PostContents
            items={[
              { id: INTRO_ID, title: "Introduction" },
              ...post.sections.map(({ id, title }) => ({ id, title })),
            ]}
          />
          <div className="min-w-0 max-w-3xl">
            <div id={INTRO_ID} className={ARTICLE}>
              {post.intro}
            </div>
            {post.sections.map(({ id, title, content }) => (
              <section key={id} aria-labelledby={id} className="mt-12">
                <h2
                  id={id}
                  className="text-2xl font-semibold tracking-tight md:text-3xl"
                >
                  {title}
                </h2>
                <div className={`mt-4 ${ARTICLE}`}>{content}</div>
              </section>
            ))}
            <p className="mt-12 rounded-2xl bg-[#f5f5f5] p-5 text-sm text-brand-dark/75">
              This article is general information, not financial advice. Think
              about your own situation, and get independent advice if you’re
              unsure.
            </p>
          </div>
        </div>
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
