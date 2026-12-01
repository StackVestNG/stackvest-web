import Image from "next/image";
import Link from "next/link";
import { StoreLinks } from "@/components/app-download/store-links";
import { BrandPattern } from "@/components/brand-pattern";
import { SocialLinks } from "@/components/social-links";
import { FOOTER_LINK_GROUPS, LEGAL_DISCLOSURES } from "./footer-content";

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-footer-accent";

function FooterBrand() {
  return (
    <div className="max-md:flex max-md:flex-col max-md:items-center max-md:text-center">
      <Link
        href="/"
        aria-label="StackVest home"
        className={`inline-block rounded-sm ${FOCUS_RING}`}
      >
        <Image
          src="/stackvest-logo-light.svg"
          alt=""
          width={629}
          height={94}
          className="h-8 w-auto"
        />
      </Link>
      <p className="mt-6 text-sm text-footer-muted">
        © Copyright StackVest. All rights reserved.
      </p>
      <SocialLinks
        className="mt-8 max-md:justify-center"
        linkClassName={`bg-white/10 hover:bg-footer-hover hover:text-footer ${FOCUS_RING}`}
      />
      <StoreLinks
        className="mt-8 max-md:justify-center"
        linkClassName={`border-white/20 bg-white/10 hover:border-footer-hover hover:bg-footer-hover hover:text-footer ${FOCUS_RING}`}
      />
    </div>
  );
}

function FooterNavigation() {
  return (
    <nav
      aria-label="Footer"
      className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4 lg:flex lg:justify-end lg:gap-x-8 xl:gap-x-12"
    >
      {FOOTER_LINK_GROUPS.map(({ title, links }) => (
        // Only the first column, which has the longest links, can wrap on desktop.
        <div key={title} className="lg:not-first:shrink-0">
          <h2 className="font-semibold text-footer-muted">{title}</h2>
          <ul className="mt-6 space-y-3">
            {links.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  prefetch={false}
                  className={`inline-block rounded-sm py-1 transition-colors hover:text-footer-hover ${FOCUS_RING}`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function Footer() {
  return (
    <footer data-background="dark" className="bg-footer font-sans text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid gap-16 lg:grid-cols-[1fr_2fr]">
          <FooterBrand />
          <FooterNavigation />
        </div>
        <div className="mt-16 space-y-6 border-t border-white/15 pt-12 leading-7 text-footer-muted">
          {LEGAL_DISCLOSURES.map((disclosure) => (
            <p key={disclosure}>{disclosure}</p>
          ))}
        </div>
      </div>
      <BrandPattern className="min-w-[1600px] opacity-40" />
    </footer>
  );
}
