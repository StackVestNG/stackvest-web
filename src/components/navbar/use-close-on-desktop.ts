import { useEffect } from "react";

/** Tailwind's md breakpoint, where the desktop menu replaces the mobile one. */
const DESKTOP_QUERY = "(min-width: 48rem)";

/** Closes the mobile menu if the window grows to the desktop layout. */
export function useCloseOnDesktop(isOpen: boolean, onClose: () => void) {
  useEffect(() => {
    if (!isOpen) return;

    const desktop = window.matchMedia(DESKTOP_QUERY);
    const closeOnDesktop = () => {
      if (desktop.matches) onClose();
    };

    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [isOpen, onClose]);
}
