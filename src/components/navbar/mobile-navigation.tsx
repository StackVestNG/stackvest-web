import Link from "next/link";
import { useRef } from "react";
import { hasDetails, PRIMARY_LINK_GROUPS } from "@/config/site-navigation";
import { DownloadButton } from "./download-button";
import { DetailedNavLink } from "./detailed-link";
import { NAV_FOCUS_RING } from "./styles";

const PANEL_ID = "mobile-menu";

interface MobileNavigationProps {
  readonly isOpen: boolean;
  readonly onToggle: () => void;
  readonly onClose: () => void;
  readonly onDownload: () => void;
}

export function MobileNavigation({
  isOpen,
  onToggle,
  onClose,
  onDownload,
}: MobileNavigationProps) {
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const handleDownload = () => {
    // The dialog returns focus to the element focused before it opened. The
    // download button gets hidden with the menu, so use the menu button.
    menuButtonRef.current?.focus();
    onDownload();
  };

  return (
    <div className="pointer-events-auto md:hidden">
      <button
        ref={menuButtonRef}
        type="button"
        aria-label="Menu"
        aria-expanded={isOpen}
        aria-controls={PANEL_ID}
        onClick={onToggle}
        className={`glass flex size-12 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-brand-pale ${NAV_FOCUS_RING}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-6 fill-none stroke-current stroke-2"
          strokeLinecap="round"
        >
          <path
            d={isOpen ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"}
          />
        </svg>
      </button>
      {/* Full screen, but behind the logo and the menu button. Only the links
          scroll, so the download button always stays in view. */}
      <nav
        id={PANEL_ID}
        aria-label="Mobile"
        hidden={!isOpen}
        className="fixed inset-0 -z-10 flex flex-col bg-white pt-20"
      >
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-2">
          {PRIMARY_LINK_GROUPS.map(({ title, links }) => (
            <div key={title} className="mb-6">
              <h2 className="text-sm font-semibold text-brand-dark/70">
                {title}
              </h2>
              <ul className="mt-1">
                {hasDetails(links)
                  ? links.map((link) => (
                      <li key={link.href} className="-mx-3">
                        <DetailedNavLink link={link} onClick={onClose} />
                      </li>
                    ))
                  : links.map(({ label, href }) => (
                      <li key={href}>
                        <Link
                          href={href}
                          prefetch={false}
                          onClick={onClose}
                          className={`-mx-3 block rounded-lg px-3 py-2.5 transition-colors hover:bg-brand/25 ${NAV_FOCUS_RING}`}
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-brand-dark/10 p-4">
          <DownloadButton className="w-full" onClick={handleDownload} />
        </div>
      </nav>
    </div>
  );
}
