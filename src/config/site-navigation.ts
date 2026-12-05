export interface SiteLink {
  readonly label: string;
  readonly href: string;
}

export type ServiceIconName =
  "investing" | "credit" | "tax" | "bills" | "send" | "international";

export type NavIconName = ServiceIconName | "about" | "blog" | "careers";

/** A link shown with an icon and a short description in the menus. */
export interface DetailedLink extends SiteLink {
  readonly description: string;
  readonly icon: NavIconName;
}

export interface Service extends DetailedLink {
  readonly icon: ServiceIconName;
}

export interface SiteLinkGroup {
  readonly title: string;
  readonly links: readonly SiteLink[] | readonly DetailedLink[];
}

/** True when every link in a group has an icon and a description. */
export function hasDetails(
  links: SiteLinkGroup["links"],
): links is readonly DetailedLink[] {
  return links.every((link) => "description" in link);
}

/** Used for the Products links and the contact form topics. */
export const SERVICES: readonly Service[] = [
  {
    label: "Stock and ETF investing",
    description: "Invest in stocks and ETFs from the app.",
    href: "/investing",
    icon: "investing",
  },
  {
    label: "Credit check",
    description: "See your credit profile in the app.",
    href: "/credit-check",
    icon: "credit",
  },
  {
    label: "StackTax",
    description: "Pay Nigerian taxes and keep your receipts.",
    href: "/stacktax",
    icon: "tax",
  },
  {
    label: "Bills and utilities",
    description: "Pay for electricity, airtime, data and cable TV.",
    href: "/bills",
    icon: "bills",
  },
  {
    label: "Local fund transfers",
    description: "Send money to any Nigerian bank account.",
    href: "/local-transfers",
    icon: "send",
  },
  {
    label: "International transfers (inbound)",
    description: "Receive money from abroad, paid out in naira.",
    href: "/international-transfers",
    icon: "international",
  },
];

export const COMPANY_LINKS: readonly DetailedLink[] = [
  {
    label: "About us",
    description: "Our mission and what we stand for.",
    href: "/about",
    icon: "about",
  },
  {
    label: "Blog",
    description: "News, guides and money tips.",
    href: "/blog",
    icon: "blog",
  },
  {
    label: "Careers",
    description: "Join the team building StackVest.",
    href: "/careers",
    icon: "careers",
  },
];

/** Link groups shared by the navbar and footer. */
export const PRIMARY_LINK_GROUPS: readonly SiteLinkGroup[] = [
  {
    title: "Products",
    links: SERVICES,
  },
  {
    title: "Company",
    links: COMPANY_LINKS,
  },
  {
    title: "Support",
    links: [
      { label: "FAQ's", href: "/faqs" },
      { label: "Contact us", href: "/contact" },
      { label: "Give feedback", href: "/feedback" },
    ],
  },
];
