export interface SiteLink {
  readonly label: string;
  readonly href: string;
}

export interface SiteLinkGroup {
  readonly title: string;
  readonly links: readonly SiteLink[];
}

/** Link groups shared by the navbar and footer. */
export const PRIMARY_LINK_GROUPS: readonly SiteLinkGroup[] = [
  {
    title: "Product",
    links: [
      { label: "Savings", href: "/savings" },
      { label: "Investments", href: "/investments" },
      { label: "How it works", href: "/how-it-works" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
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
