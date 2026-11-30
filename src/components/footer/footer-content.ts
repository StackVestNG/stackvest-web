import {
  PRIMARY_LINK_GROUPS,
  type SiteLink,
  type SiteLinkGroup,
} from "@/config/site-navigation";
import type { BrandIconName } from "@/components/brand-icon";

interface SocialLink extends SiteLink {
  readonly icon: BrandIconName;
}

export const FOOTER_LINK_GROUPS: readonly SiteLinkGroup[] = [
  ...PRIMARY_LINK_GROUPS,
  {
    title: "Legal",
    links: [
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Privacy policy", href: "/privacy" },
    ],
  },
];

// TODO: Replace each "#" with the official StackVest account URL.
export const SOCIAL_LINKS: readonly SocialLink[] = [
  { label: "X", href: "#", icon: "x" },
  { label: "Instagram", href: "#", icon: "instagram" },
  { label: "Facebook", href: "#", icon: "facebook" },
  { label: "YouTube", href: "#", icon: "youtube" },
];

export const LEGAL_DISCLOSURES: readonly string[] = [
  "StackVest is an all-in-one financial services platform designed to simplify how individuals and businesses manage their finances, meet financial obligations and build wealth. From seamless tax remittances to accessible investment opportunities and everyday financial solutions, we bring essential services together in one convenient platform. Our focus is on making financial management simpler, tax compliance more convenient and wealth creation more accessible, empowering you to make informed financial decisions and build a stronger financial future with StackVest.",
];
