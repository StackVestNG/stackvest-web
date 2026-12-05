"use client";

import { openAppDownload } from "@/components/app-download/open-app-download";
import { APP_DOWNLOAD_LABEL } from "@/config/app-download";

/** Opens the navbar's download pop-up from elsewhere on the page. */
export function DownloadAppButton() {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={openAppDownload}
      className="inline-flex cursor-pointer items-center justify-center rounded-full bg-white px-6 py-3.5 font-medium text-brand-dark transition-colors hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      {APP_DOWNLOAD_LABEL}
    </button>
  );
}
