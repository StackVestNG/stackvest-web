"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useActiveSection } from "@/components/use-active-section";

export interface ContentsItem {
  readonly id: string;
  readonly title: string;
}

interface LegalContentsProps {
  readonly items: readonly ContentsItem[];
}

const formatNumber = (index: number) => String(index + 1).padStart(2, "0");

/**
 * The "On this page" list. On large screens it stays beside the text and
 * highlights the section being read. On smaller screens it opens and closes.
 */
export function LegalContents({ items }: LegalContentsProps) {
  const ids = useMemo(() => items.map(({ id }) => id), [items]);
  const activeId = useActiveSection(ids);
  const [isOpen, setIsOpen] = useState(false);
  const listRef = useRef<HTMLOListElement>(null);
  const listId = useId();

  const activeIndex = Math.max(0, ids.indexOf(activeId ?? ""));
  const progress = ((activeIndex + 1) / items.length) * 100;

  // Keeps the highlighted link in view when the list is taller than the window.
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!list || !link || list.scrollHeight <= list.clientHeight) return;

    const linkTop = link.offsetTop - list.offsetTop;
    const isAbove = linkTop < list.scrollTop;
    const isBelow =
      linkTop + link.offsetHeight > list.scrollTop + list.clientHeight;
    if (isAbove || isBelow) {
      list.scrollTo({ top: linkTop - list.clientHeight / 2 });
    }
  }, [activeId]);

  return (
    <nav
      aria-labelledby={`${listId}-title`}
      className="rounded-3xl bg-[#f5f5f5] p-2 lg:sticky lg:top-28 lg:flex lg:max-h-[calc(100dvh-9rem)] lg:flex-col lg:self-start"
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={listId}
        onClick={() => setIsOpen((open) => !open)}
        className="flex w-full items-center justify-between gap-4 rounded-2xl px-4 py-3 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-dark lg:hidden"
      >
        <span>
          <span id={`${listId}-title`} className="block font-semibold">
            On this page
          </span>
          <span className="block text-sm text-brand-dark/70">
            {items.length} sections
          </span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`size-5 shrink-0 transition-transform motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      <div aria-hidden="true" className="hidden px-4 pb-4 pt-3 lg:block">
        <div className="flex items-baseline justify-between gap-4">
          <span className="font-semibold">On this page</span>
          <span className="text-sm tabular-nums text-brand-dark/70">
            {formatNumber(activeIndex)} / {formatNumber(items.length - 1)}
          </span>
        </div>
        <div className="mt-3 h-1 overflow-hidden rounded-full bg-brand-dark/10">
          <div
            className="h-full rounded-full bg-brand transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <ol
        ref={listRef}
        id={listId}
        className={`${isOpen ? "block" : "hidden"} mt-1 space-y-0.5 overscroll-contain lg:mt-0 lg:block lg:min-h-0 lg:flex-1 lg:overflow-y-auto`}
      >
        {items.map(({ id, title }, index) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={id === activeId ? "location" : undefined}
              onClick={() => setIsOpen(false)}
              className="group flex gap-3 rounded-2xl px-4 py-2.5 text-sm text-brand-dark/70 transition-colors hover:bg-white/70 hover:text-brand-dark focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-dark aria-[current=location]:bg-white aria-[current=location]:font-medium aria-[current=location]:text-brand-dark aria-[current=location]:shadow-sm"
            >
              <span className="shrink-0 tabular-nums text-brand-dark/60 group-aria-[current=location]:text-brand-dark">
                {formatNumber(index)}
              </span>
              <span>{title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
