import {
  BriefcaseBusiness,
  Building2,
  ChartNoAxesCombined,
  Gauge,
  Globe,
  Newspaper,
  ReceiptText,
  Send,
  Zap,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import type { DetailedLink, NavIconName } from "@/config/site-navigation";

export const NAV_ICONS: Record<NavIconName, LucideIcon> = {
  investing: ChartNoAxesCombined,
  credit: Gauge,
  tax: ReceiptText,
  bills: Zap,
  send: Send,
  international: Globe,
  about: Building2,
  blog: Newspaper,
  careers: BriefcaseBusiness,
};

interface DetailedLinkProps {
  readonly link: DetailedLink;
  readonly onClick: () => void;
}

/** A link's icon, name and description, for the desktop and mobile menus. */
export function DetailedNavLink({ link, onClick }: DetailedLinkProps) {
  const { label, description, href, icon } = link;
  const Icon = NAV_ICONS[icon];

  return (
    <Link
      href={href}
      prefetch={false}
      onClick={onClick}
      className="flex items-center gap-4 rounded-lg px-3 py-3 transition-colors hover:bg-brand-mist focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-dark"
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-pale">
        <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
      </span>
      <span>
        <span className="block font-medium">{label}</span>{" "}
        <span className="block text-sm text-brand-dark/75">{description}</span>
      </span>
    </Link>
  );
}
