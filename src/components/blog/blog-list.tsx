"use client";

import { useState } from "react";
import type { BlogPostSummary } from "@/content/blog";
import { PostCard } from "./post-card";

const ALL = "All";

interface BlogListProps {
  readonly posts: readonly BlogPostSummary[];
}

/** Category filters and the grid of posts. */
export function BlogList({ posts }: BlogListProps) {
  const [selected, setSelected] = useState(ALL);

  const categories = [
    ALL,
    ...new Set(posts.map((post) => post.category.label)),
  ];
  const shown =
    selected === ALL
      ? posts
      : posts.filter((post) => post.category.label === selected);

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-16 md:pb-36 md:pt-24 lg:px-8">
      {categories.length > 2 && (
        <div
          role="group"
          aria-label="Filter posts by topic"
          className="-mx-6 flex gap-3 overflow-x-auto px-6 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={selected === category}
              onClick={() => setSelected(category)}
              className="shrink-0 cursor-pointer rounded-full bg-[#f5f5f5] px-6 py-3 font-medium text-brand-dark transition-colors hover:bg-[#dbdbdb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark aria-pressed:bg-footer aria-pressed:text-white"
            >
              {category}
            </button>
          ))}
        </div>
      )}
      <p aria-live="polite" className="sr-only">
        Showing {shown.length} {shown.length === 1 ? "post" : "posts"}
      </p>
      <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 md:mt-16">
        {shown.map((post, index) => (
          <li key={post.slug} className="flex">
            <PostCard post={post} isPriority={index < 3} />
          </li>
        ))}
      </ul>
    </div>
  );
}
