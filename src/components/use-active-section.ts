"use client";

import { useEffect, useState } from "react";

/** How far below the top of the window a heading counts as being read. */
const READING_LINE_PX = 140;

/**
 * Returns the id of the section being read: the last heading that has
 * scrolled above the reading line. The observer only runs when a heading
 * crosses that line, so it doesn't do work on every scroll.
 */
export function useActiveSection(ids: readonly string[]): string | undefined {
  const [activeId, setActiveId] = useState<string | undefined>(ids[0]);

  useEffect(() => {
    const headings = ids
      .map((id) => document.getElementById(id))
      .filter((heading): heading is HTMLElement => heading !== null);
    if (headings.length === 0) return;

    const update = () => {
      const passed = headings.filter(
        (heading) => heading.getBoundingClientRect().top <= READING_LINE_PX,
      );
      setActiveId((passed.at(-1) ?? headings[0]).id);
    };

    const observer = new IntersectionObserver(update, {
      rootMargin: `-${READING_LINE_PX}px 0px 0px 0px`,
    });
    headings.forEach((heading) => observer.observe(heading));
    update();

    return () => observer.disconnect();
  }, [ids]);

  return activeId;
}
