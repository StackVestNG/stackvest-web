import { BrandMark } from "@/components/brand-mark";
import { SITE_NAME } from "@/config/site";
import type { BlogPostSummary } from "@/content/blog";
import { formatPostDate } from "@/content/blog/format";

interface PostBylineProps {
  readonly post: BlogPostSummary;
}

const DOT = (
  <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
);

/** Who wrote the post, with its date and reading time. */
export function PostByline({ post }: PostBylineProps) {
  return (
    <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
      <p className="flex items-center gap-3 text-lg font-medium">
        <span className="flex size-11 items-center justify-center rounded-full bg-footer">
          <BrandMark className="h-4 w-auto text-brand" />
        </span>
        {SITE_NAME} team
      </p>
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-brand-dark/75">
        <time dateTime={post.publishedOn}>
          {formatPostDate(post.publishedOn)}
        </time>
        {DOT}
        <span>{post.readingMinutes} min read</span>
      </p>
    </div>
  );
}
