/** Sent by buttons outside the navbar, which owns the download pop-up. */
export const OPEN_APP_DOWNLOAD_EVENT = "stackvest:open-app-download";

export function openAppDownload(): void {
  window.dispatchEvent(new Event(OPEN_APP_DOWNLOAD_EVENT));
}
