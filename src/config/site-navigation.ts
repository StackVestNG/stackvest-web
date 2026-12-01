export interface SiteLink {
  readonly label: string;
  readonly href: string;
}

export interface SiteLinkGroup {
  readonly title: string;
  readonly links: readonly SiteLink[];
}

export type ServiceIconName =
  | "investing"
  | "credit"
  | "tax"
  | "bills"
  | "send"
  | "international";

export interface Service extends SiteLink {
  /** Shown in the desktop Products dropdown. */
  readonly description: string;
  readonly icon: ServiceIconName;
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

/** Link groups shared by the navbar and footer. */
export const PRIMARY_LINK_GROUPS: readonly SiteLinkGroup[] = [
  {
    title: "Products",
    links: SERVICES,
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "How it works", href: "/how-it-works" },
      { label: "Pricing", href: "/pricing" },
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "/careers" },
    ],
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
