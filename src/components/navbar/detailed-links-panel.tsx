import type { DetailedLink } from "@/config/site-navigation";
import { DetailedNavLink } from "./detailed-link";

interface DetailedLinksPanelProps {
  readonly id: string;
  readonly links: readonly DetailedLink[];
  readonly isOpen: boolean;
  readonly onClose: () => void;
}

/** The wide Products and Company dropdowns, centered below the whole menu. */
export function DetailedLinksPanel({
  id,
  links,
  isOpen,
  onClose,
}: DetailedLinksPanelProps) {
  return (
    <div
      id={id}
      hidden={!isOpen}
      className="absolute left-1/2 top-full mt-3 w-155 before:absolute before:inset-x-0 before:-top-7 before:h-7 -translate-x-1/2 rounded-2xl bg-white text-base text-brand-dark shadow-[0_4px_32px] shadow-brand-dark/20"
    >
      {/* The ::before strip covers the gap up to the menu, so hover isn’t lost. */}
      {/* Scrolls if the window is too short to show every link. */}
      <ul className="max-h-[calc(100dvh-6.5rem)] divide-y divide-brand-dark/10 overflow-y-auto overscroll-contain rounded-2xl px-2">
        {links.map((link) => (
          <li key={link.href} className="py-1.5">
            <DetailedNavLink link={link} onClick={onClose} />
          </li>
        ))}
      </ul>
    </div>
  );
}
