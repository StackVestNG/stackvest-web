import { useEffect, useState, type RefObject } from "react";

/** "page" is any area without a label, which follows the light or dark mode. */
export type Background = "light" | "dark" | "page";

const LABELED_SECTIONS = "[data-background]";

function findBackgroundBehind(element: HTMLElement): Background {
  const { top, height } = element.getBoundingClientRect();
  const centerY = top + height / 2;

  // Nested sections come later in the page, so the last match is the closest.
  const section = Array.from(
    document.querySelectorAll<HTMLElement>(LABELED_SECTIONS),
  ).findLast((candidate) => {
    const bounds = candidate.getBoundingClientRect();
    return bounds.top <= centerY && bounds.bottom > centerY;
  });

  const background = section?.dataset.background;
  return background === "light" || background === "dark" ? background : "page";
}

/**
 * Tracks the background behind a fixed element. Label full-width sections with
 * data-background="light" or data-background="dark".
 */
export function useBackgroundBehind(
  elementRef: RefObject<HTMLElement | null>,
): Background {
  const [background, setBackground] = useState<Background>("page");

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      if (elementRef.current) {
        setBackground(findBackgroundBehind(elementRef.current));
      }
    };
    const scheduleUpdate = () => {
      if (frame === 0) frame = requestAnimationFrame(update);
    };

    // Page changes can move or swap sections without a scroll. Next.js can
    // also keep old pages in the document and hide them with inline styles.
    const mutationObserver = new MutationObserver(scheduleUpdate);
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
      attributeFilter: ["data-background", "hidden", "style"],
    });
    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(document.body);

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();

    return () => {
      cancelAnimationFrame(frame);
      mutationObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [elementRef]);

  return background;
}
