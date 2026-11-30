import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import type { MouseEvent, RefObject } from "react";
import { BrandPattern } from "@/components/brand-pattern";
import { APP_DOWNLOAD_URL } from "@/config/app-download";
import { StoreLinks } from "./store-links";

const TITLE_ID = "app-download-title";
const QR_SIZE = 224;
const QR_QUIET_ZONE = 4;
const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark";

function DownloadQrCode() {
  return (
    <div className="mt-6 hidden rounded-2xl bg-brand-pale p-2 md:block">
      {APP_DOWNLOAD_URL ? (
        <QRCodeSVG
          value={APP_DOWNLOAD_URL}
          title="QR code to download the StackVest app"
          size={QR_SIZE}
          marginSize={QR_QUIET_ZONE}
          level="M"
          fgColor="#012f13"
          className="rounded-xl"
        />
      ) : (
        <p className="flex size-56 items-center justify-center rounded-xl border-2 border-dashed border-brand-dark/30 bg-white p-6 text-brand-dark/75">
          QR code coming soon
        </p>
      )}
    </div>
  );
}

function DownloadInstructions() {
  return (
    <p className="mt-3 max-w-sm text-lg text-brand-dark/75">
      {APP_DOWNLOAD_URL && (
        <span className="hidden md:inline">
          Scan the QR code with your phone’s camera, or choose your app store.
        </span>
      )}
      <span className={APP_DOWNLOAD_URL ? "md:hidden" : undefined}>
        Choose your app store to get started.
      </span>
    </p>
  );
}

interface AppDownloadDialogProps {
  readonly ref: RefObject<HTMLDialogElement | null>;
}

export function AppDownloadDialog({ ref }: AppDownloadDialogProps) {
  const closeDialog = () => ref.current?.close();
  const closeOnBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    // The content fills the dialog, so only backdrop clicks target it directly.
    if (event.target === event.currentTarget) closeDialog();
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby={TITLE_ID}
      onClick={closeOnBackdropClick}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto overscroll-contain rounded-3xl bg-brand-mist font-sans text-brand-dark shadow-2xl backdrop:bg-brand-dark/70"
    >
      <div className="relative">
        <button
          type="button"
          aria-label="Close"
          onClick={closeDialog}
          className={`absolute right-4 top-4 flex size-11 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-brand-pale ${FOCUS_RING}`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-6 fill-none stroke-current stroke-2"
            strokeLinecap="round"
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        <div className="flex flex-col items-center px-6 pb-8 pt-16 text-center md:pt-12">
          <h2
            id={TITLE_ID}
            className="max-w-md text-balance text-3xl font-bold tracking-tight md:text-4xl"
          >
            Build your future, one stack at a time.
          </h2>
          <DownloadInstructions />
          <DownloadQrCode />
          <StoreLinks
            className="mt-6 justify-center"
            linkClassName={`border-brand-dark bg-brand-dark text-white hover:border-brand hover:bg-brand hover:text-brand-dark ${FOCUS_RING}`}
          />
          <p className="mt-6 text-brand-dark/75">
            Need help?{" "}
            <Link
              href="/contact"
              prefetch={false}
              onClick={closeDialog}
              className={`rounded-sm font-semibold text-brand-dark underline underline-offset-4 ${FOCUS_RING}`}
            >
              Contact us
            </Link>
          </p>
        </div>
        <BrandPattern className="min-w-[900px] opacity-40" />
      </div>
    </dialog>
  );
}
