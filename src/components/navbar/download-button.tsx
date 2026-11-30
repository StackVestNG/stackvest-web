import { APP_DOWNLOAD_LABEL } from "@/config/app-download";
import { NAV_FOCUS_RING } from "./styles";
import type { Background } from "./use-background-behind";

/** An inset ring looks like a border but doesn't change the button's size. */
const BORDER: Record<Background, string> = {
  light: "",
  dark: "ring-1 ring-inset ring-white/40",
  page: "dark:ring-1 dark:ring-inset dark:ring-white/40",
};

interface DownloadButtonProps {
  readonly background?: Background;
  readonly className?: string;
  readonly onClick: () => void;
}

export function DownloadButton({
  background = "light",
  className = "",
  onClick,
}: DownloadButtonProps) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={onClick}
      className={`inline-flex items-center rounded-full bg-footer px-5 py-3 transition duration-300 cursor-pointer justify-center whitespace-nowrap font-medium text-white hover:bg-brand hover:text-brand-dark md:text-sm lg:text-base ${BORDER[background]} ${className} ${NAV_FOCUS_RING}`}
    >
      {APP_DOWNLOAD_LABEL}
    </button>
  );
}
