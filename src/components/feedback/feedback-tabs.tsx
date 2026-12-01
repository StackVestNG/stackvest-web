"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { label: "Share feedback", href: "/feedback" },
  { label: "Report a problem", href: "/feedback/report-a-problem" },
] as const;

/** Links between the two forms. Each one has its own page, so it can be shared. */
export function FeedbackTabs() {
  const pathname = usePathname();

  return (
    <nav aria-label="Feedback options" className="flex justify-center">
      <ul className="flex gap-1 rounded-full bg-brand-pale p-1.5">
        {TABS.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              scroll={false}
              aria-current={pathname === href ? "page" : undefined}
              className="block whitespace-nowrap rounded-full px-3 py-3 text-sm font-medium transition-colors hover:bg-brand-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark aria-[current=page]:bg-footer aria-[current=page]:text-white sm:px-6 sm:text-base"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
