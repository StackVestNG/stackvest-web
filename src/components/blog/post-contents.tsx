"use client";

import { useMemo } from "react";
import { useActiveSection } from "@/components/use-active-section";

interface ContentsItem {
  readonly id: string;
  readonly title: string;
}

interface PostContentsProps {
  readonly items: readonly ContentsItem[];
}

const PILL =
  "block rounded-full border px-6 py-3.5 text-lg leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark";
const INACTIVE =
  "border-brand-dark/15 text-brand-dark hover:border-brand-dark/40 hover:bg-brand-mist";
const ACTIVE = "border-footer bg-footer text-white";

/**
 * The post's sections as pill links. On large screens it's a sticky column
 * that highlights the section being read. On smaller screens it's a row
 * that scrolls sideways.
 */
export function PostContents({ items }: PostContentsProps) {
  const ids = useMemo(() => items.map(({ id }) => id), [items]);
  const activeId = useActiveSection(ids);

  return (
    <nav
      aria-label="In this post"
      className="lg:sticky lg:top-28 lg:self-start"
    >
      <ul className="-mx-6 flex gap-3 overflow-x-auto px-6 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0">
        {items.map(({ id, title }) => {
          const isActive = id === activeId;
          return (
            <li key={id} className="shrink-0 lg:shrink">
              <a
                href={`#${id}`}
                aria-current={isActive ? "location" : undefined}
                className={`${PILL} whitespace-nowrap lg:whitespace-normal ${isActive ? ACTIVE : INACTIVE}`}
              >
                {title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
