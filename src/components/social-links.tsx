import { SOCIAL_LINKS } from "@/config/social-links";
import { BrandIcon } from "./brand-icon";

interface SocialLinksProps {
  readonly className: string;
  readonly linkClassName: string;
}

export function SocialLinks({ className, linkClassName }: SocialLinksProps) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {SOCIAL_LINKS.map(({ label, href, icon }) => (
        <li key={icon}>
          <a
            href={href}
            aria-label={`StackVest: ${label}`}
            className={`flex size-11 items-center justify-center rounded-full transition-colors ${linkClassName}`}
          >
            <BrandIcon name={icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}
