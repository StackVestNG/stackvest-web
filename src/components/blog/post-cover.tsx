import Image from "next/image";
import { NAV_ICONS } from "@/components/navbar/detailed-link";
import type { BlogPostSummary } from "@/content/blog";

interface PostCoverProps {
  readonly post: BlogPostSummary;
  readonly sizes: string;
  readonly isPriority?: boolean;
  readonly className?: string;
}

/** The post's photo, or a branded cover with its category icon. */
export function PostCover({
  post,
  sizes,
  isPriority = false,
  className = "",
}: PostCoverProps) {
  const { image, category } = post;

  if (image) {
    return (
      <div className={`relative overflow-hidden bg-brand-pale ${className}`}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={isPriority}
          className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
        />
      </div>
    );
  }

  const Icon = NAV_ICONS[category.icon];

  return (
    <div
      aria-hidden="true"
      className={`relative flex items-center justify-center overflow-hidden bg-brand-pale ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,white,transparent_60%)] opacity-70" />
      <span className="relative flex size-24 items-center justify-center rounded-3xl bg-white shadow-[0_8px_32px] shadow-brand-dark/10 transition-transform duration-500 group-hover:scale-110 motion-reduce:transition-none md:size-28">
        <Icon
          className="size-11 text-brand-dark md:size-12"
          strokeWidth={1.5}
        />
      </span>
    </div>
  );
}
