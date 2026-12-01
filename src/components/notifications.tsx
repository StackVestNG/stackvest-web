import type { CSSProperties } from "react";
import { Toaster } from "sonner";

/** Sonner's default green and red text don't have enough contrast. */
const STYLE = {
  fontFamily: "inherit",
  "--success-bg": "var(--brand-mist)",
  "--success-border": "var(--brand)",
  "--success-text": "var(--brand-dark)",
  "--error-text": "#a30d11",
} as CSSProperties;

/** Shows the messages created with Sonner's toast() on any page. */
export function Notifications() {
  return (
    <Toaster
      theme="light"
      richColors
      closeButton
      style={STYLE}
      toastOptions={{
        classNames: { closeButton: "size-6!" },
        closeButtonAriaLabel: "Close notification",
      }}
    />
  );
}
