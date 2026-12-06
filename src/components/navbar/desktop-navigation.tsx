import Link from "next/link";
import { hasDetails, PRIMARY_LINK_GROUPS } from "@/config/site-navigation";
import { DetailedLinksPanel } from "./detailed-links-panel";
import { NAV_FOCUS_RING } from "./styles";
import type { Background } from "./use-background-behind";
import { useHoverMenu } from "./use-hover-menu";

/** The solid color replaces the glass when reduced transparency is on. */
const MENU_COLORS: Record<
  Background,
  { readonly text: string; readonly solid: string }
> = {
  light: {
    text: "text-brand-dark",
    solid: "[--menu-solid:white]",
  },
  dark: {
    text: "text-white",
    solid: "[--menu-solid:var(--brand-dark)]",
  },
  page: {
    text: "text-brand-dark dark:text-white",
    solid: "[--menu-solid:white] dark:[--menu-solid:var(--brand-dark)]",
  },
};

interface DesktopNavigationProps {
  readonly background: Background;
  readonly openMenu: string | null;
  readonly onOpen: (menu: string) => void;
  readonly onToggle: (menu: string) => void;
  readonly onClose: () => void;
}

export function DesktopNavigation({
  background,
  openMenu,
  onOpen,
  onToggle,
  onClose,
}: DesktopNavigationProps) {
  const { text, solid } = MENU_COLORS[background];
  const { itemHandlers, buttonHandlers } = useHoverMenu(
    onOpen,
    onToggle,
    onClose,
  );

  return (
    <nav
      aria-label="Main"
      className={`pointer-events-auto relative hidden border border-transparent md:flex md:text-sm lg:text-base ${text}`}
    >
      {/* A separate layer, because a blurred parent would stop the menus
          inside it from blurring the page. */}
      <div
        aria-hidden="true"
        className={`absolute -inset-px -z-10 rounded-full border border-white/40 bg-white/10 backdrop-blur-md [@media(prefers-reduced-transparency:reduce)]:bg-(--menu-solid) ${solid}`}
      />
      <ul className="flex items-center space-x-7 px-8 lg:space-x-10 py-4">
        {PRIMARY_LINK_GROUPS.map(({ title, links }) => {
          const isOpen = openMenu === title;
          const isDetailed = hasDetails(links);
          const panelId = `desktop-menu-${title.toLowerCase()}`;

          return (
            // Detailed panels are positioned from the whole menu instead.
            <li
              key={title}
              className={isDetailed ? undefined : "relative"}
              {...itemHandlers(title)}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                {...buttonHandlers(title)}
                className="-mx-3 -my-2 flex cursor-pointer items-center gap-2 rounded-full px-3 py-2 font-medium transition-colors hover:bg-brand-mist hover:text-brand-dark focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current aria-expanded:bg-brand-mist aria-expanded:text-brand-dark"
              >
                {title}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className={`size-4 fill-none stroke-current stroke-2 transition-transform motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`}
                >
                  <path d="m4 6 4 4 4-4" />
                </svg>
              </button>
              {hasDetails(links) ? (
                <DetailedLinksPanel
                  id={panelId}
                  links={links}
                  isOpen={isOpen}
                  onClose={onClose}
                />
              ) : (
                <ul
                  id={panelId}
                  hidden={!isOpen}
                  className="glass absolute -left-3 top-full mt-7 w-max before:absolute before:inset-x-0 before:-top-7 before:h-7 min-w-56 rounded-2xl p-2 text-base text-brand-dark [--glass-opacity:85%]"
                >
                  {links.map(({ label, href }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        prefetch={false}
                        onClick={onClose}
                        className={`block rounded-lg px-4 py-3 transition-colors hover:bg-brand/25 ${NAV_FOCUS_RING}`}
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
