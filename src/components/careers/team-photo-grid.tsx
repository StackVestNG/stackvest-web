"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { TeamPhoto } from "./careers-content";

/** Each column's photo shapes, so the grid looks staggered. */
const PHOTO_SHAPES = [
  ["aspect-[4/5]", "aspect-[4/5]"],
  ["aspect-[5/6]", "aspect-[1/1]"],
  ["aspect-[1/1]", "aspect-[5/6]"],
  ["aspect-[4/5]", "aspect-[4/5]"],
] as const;

/**
 * How far each column travels, in pixels, as the grid scrolls through the
 * screen. Neighbouring columns move in opposite directions. On mobile the
 * columns wrap into two rows, so they stay still.
 */
const COLUMN_TRAVEL = [-70, 90, -110, 80] as const;

/** Room above and below the photos, so moving columns aren't cut off. */
const TRAVEL_ROOM = "md:py-28";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

interface TeamPhotoGridProps {
  readonly photos: readonly TeamPhoto[];
}

/**
 * Sets --scroll on the grid: -1 as it enters the bottom of the screen,
 * 0 in the middle and 1 as it leaves the top.
 */
function useScrollProgress(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia(REDUCED_MOTION).matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = element.getBoundingClientRect();
      const progress =
        (window.innerHeight - top) / (window.innerHeight + height);
      const clamped = Math.min(Math.max(progress, 0), 1);
      element.style.setProperty("--scroll", String(clamped * 2 - 1));
    };
    const onScroll = () => {
      if (frame === 0) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [ref]);
}

/** Staggered photo columns that drift at different speeds as you scroll. */
export function TeamPhotoGrid({ photos }: TeamPhotoGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  useScrollProgress(gridRef);

  const columns = PHOTO_SHAPES.map((shapes, column) =>
    shapes.map((shape, row) => ({ photo: photos[column * 2 + row], shape })),
  );

  return (
    <div
      ref={gridRef}
      className={`relative overflow-hidden ${TRAVEL_ROOM} [--scroll:0]`}
    >
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {columns.map((items, column) => (
          <li
            key={column}
            style={
              {
                "--travel": `${COLUMN_TRAVEL[column]}px`,
              } as React.CSSProperties
            }
            className={`flex flex-col gap-4 md:will-change-transform md:[transform:translate3d(0,calc(var(--scroll)*var(--travel)),0)] md:gap-6 ${column % 2 === 1 ? "pt-10 md:pt-16" : ""}`}
          >
            {items.map(({ photo, shape }) => (
              <div
                key={photo.src}
                className={`relative overflow-hidden rounded-3xl bg-[#f5f5f5] ${shape}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1536px) 400px, (min-width: 768px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </li>
        ))}
      </ul>
      {/* Fades the bottom of the photos into the page. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-white to-transparent"
      />
    </div>
  );
}
