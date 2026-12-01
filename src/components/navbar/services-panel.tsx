import { SERVICES } from "@/config/site-navigation";
import { ServiceLink } from "./service-link";

interface ServicesPanelProps {
  readonly id: string;
  readonly isOpen: boolean;
  readonly onClose: () => void;
}

/** The wide Products dropdown. It's centered below the whole menu. */
export function ServicesPanel({ id, isOpen, onClose }: ServicesPanelProps) {
  return (
    <div
      id={id}
      hidden={!isOpen}
      className="absolute left-1/2 top-full mt-3 w-155 -translate-x-1/2 rounded-2xl bg-white text-base text-brand-dark shadow-[0_4px_32px] shadow-brand-dark/20"
    >
      {/* Scrolls if the window is too short to show every service. */}
      <ul className="max-h-[calc(100dvh-6.5rem)] divide-y divide-brand-dark/10 overflow-y-auto overscroll-contain rounded-2xl px-2">
        {SERVICES.map((service) => (
          <li key={service.href} className="py-1.5">
            <ServiceLink service={service} onClick={onClose} />
          </li>
        ))}
      </ul>
    </div>
  );
}
