import type { BrandIconName } from "@/components/brand-icon";

interface StoreLink {
  readonly prefix: string;
  readonly label: string;
  readonly href: string;
  readonly icon: BrandIconName;
}

export const APP_DOWNLOAD_LABEL = "Download the app";

/**
 * The link encoded in the QR code. It should work for both iPhone and Android.
 * TODO: Replace null with the full URL, including https://. While it is null,
 * the modal shows "QR code coming soon".
 */
export const APP_DOWNLOAD_URL: string | null = null;

// TODO: Replace each "#" with the app's official store listing URL.
export const STORE_LINKS: readonly StoreLink[] = [
  { prefix: "Download on the", label: "App Store", href: "#", icon: "apple" },
  { prefix: "Get it on", label: "Google Play", href: "#", icon: "google-play" },
];
