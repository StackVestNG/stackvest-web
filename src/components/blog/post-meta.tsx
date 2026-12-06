import type { BlogPostSummary } from "@/content/blog";
import { formatPostDate } from "@/content/blog/format";

interface PostMetaProps {
  readonly post: BlogPostSummary;
  readonly className?: string;
}

/** Category, date and reading time, separated by dots. */
export function PostMeta({ post, className = "" }: PostMetaProps) {
  return (
    <p
      className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-sm ${className}`}
    >
      <span className="font-semibold">{post.category.label}</span>
      <span aria-hidden="true">·</span>
      <time dateTime={post.publishedOn}>
        {formatPostDate(post.publishedOn)}
      </time>
      <span aria-hidden="true">·</span>
      <span>{post.readingMinutes} min read</span>
    </p>
  );
}
