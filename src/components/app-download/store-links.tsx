import { BrandIcon } from "@/components/brand-icon";
import { STORE_LINKS } from "@/config/app-download";

interface StoreLinksProps {
  readonly className: string;
  readonly linkClassName: string;
}

export function StoreLinks({ className, linkClassName }: StoreLinksProps) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {STORE_LINKS.map(({ prefix, label, href, icon }) => (
        <li key={icon}>
          <a
            href={href}
            className={`flex h-14 w-39 items-center gap-2 rounded-xl border px-3 transition-colors ${linkClassName}`}
          >
            <BrandIcon name={icon} className="text-2xl" />
            <span className="whitespace-nowrap text-left leading-tight">
              <span className="block text-[0.6875rem]">{prefix}</span>{" "}
              <span className="block font-semibold">{label}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
