import {
  ChartNoAxesCombined,
  Gauge,
  Globe,
  ReceiptText,
  Send,
  Zap,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import type { Service, ServiceIconName } from "@/config/site-navigation";

const ICONS: Record<ServiceIconName, LucideIcon> = {
  investing: ChartNoAxesCombined,
  credit: Gauge,
  tax: ReceiptText,
  bills: Zap,
  send: Send,
  international: Globe,
};

interface ServiceLinkProps {
  readonly service: Service;
  readonly onClick: () => void;
}

/** A service's icon, name and description, for the desktop and mobile menus. */
export function ServiceLink({ service, onClick }: ServiceLinkProps) {
  const { label, description, href, icon } = service;
  const Icon = ICONS[icon];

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
