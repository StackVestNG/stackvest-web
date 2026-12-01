import type { BrandIconName } from "@/components/brand-icon";
import type { SiteLink } from "./site-navigation";

interface SocialLink extends SiteLink {
  readonly icon: BrandIconName;
}

// TODO: Replace each "#" with the official StackVest account URL.
export const SOCIAL_LINKS: readonly SocialLink[] = [
  { label: "X", href: "#", icon: "x" },
  { label: "Instagram", href: "#", icon: "instagram" },
  { label: "Facebook", href: "#", icon: "facebook" },
  { label: "YouTube", href: "#", icon: "youtube" },
];
