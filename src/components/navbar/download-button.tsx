import { APP_DOWNLOAD_LABEL } from "@/config/app-download";
import type { Background } from "./use-background-behind";

/** A dark button on light backgrounds, and a light button on dark ones. */
const COLORS: Record<Background, string> = {
  light:
    "bg-footer text-white hover:bg-brand hover:text-brand-dark focus-visible:outline-brand-dark",
  dark: "bg-white text-brand-dark hover:bg-brand focus-visible:outline-white",
  // dark:hover: is needed because dark: styles override hover: styles.
  page: "bg-footer text-white hover:bg-brand hover:text-brand-dark focus-visible:outline-brand-dark dark:bg-white dark:text-brand-dark dark:hover:bg-brand dark:focus-visible:outline-white",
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
      className={`inline-flex items-center rounded-full px-5 py-3 transition duration-300 cursor-pointer justify-center whitespace-nowrap font-medium focus-visible:outline-2 focus-visible:outline-offset-2 md:text-sm lg:text-base ${COLORS[background]} ${className}`}
    >
      {APP_DOWNLOAD_LABEL}
    </button>
  );
}
