import Link from "next/link";
import type { BlogPostSummary } from "@/content/blog";
import { PostCover } from "./post-cover";
import { PostMeta } from "./post-meta";

interface PostCardProps {
  readonly post: BlogPostSummary;
  readonly isPriority?: boolean;
  /** h3 when the cards sit under another h2, such as "Keep reading". */
  readonly headingLevel?: "h2" | "h3";
}

export function PostCard({
  post,
  isPriority = false,
  headingLevel: Heading = "h2",
}: PostCardProps) {
  return (
    <article className="group relative flex flex-col">
      <PostCover
        post={post}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        isPriority={isPriority}
        className="aspect-[4/3] rounded-3xl"
      />
      <PostMeta post={post} className="mt-6 text-brand-dark/70" />
      {/* Keep titles to about six words, so they fit on one line and the cards line up. */}
      <Heading className="mt-3 line-clamp-2 text-balance text-2xl font-semibold tracking-tight">
        {/* The ::after makes the whole card clickable. */}
        <Link
          href={`/blog/${post.slug}`}
          className="rounded-sm decoration-brand decoration-2 underline-offset-4 after:absolute after:inset-0 after:rounded-3xl group-hover:underline focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-brand-dark"
        >
          {post.title}
        </Link>
      </Heading>
      {/* Always two lines, so every card lines up. */}
      <p className="mt-3 line-clamp-2 min-h-[2lh] text-pretty text-lg text-brand-dark/75">
        {post.description}
      </p>
    </article>
  );
}
