import {
  useCallback,
  useEffect,
  useRef,
  type MouseEvent,
  type PointerEvent,
} from "react";

/** Gives the pointer time to cross the gap between a menu and its panel. */
const CLOSE_DELAY_MS = 200;

/**
 * Opens a desktop menu while a mouse hovers over it. Touch and pen input are
 * ignored, so taps and the keyboard still toggle the menu with its button.
 */
export function useHoverMenu(
  onOpen: (menu: string) => void,
  onToggle: (menu: string) => void,
  onClose: () => void,
) {
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const lastPointerType = useRef("");

  const cancelClose = useCallback(() => clearTimeout(closeTimer.current), []);

  useEffect(() => cancelClose, [cancelClose]);

  const itemHandlers = (menu: string) => ({
    onPointerEnter: (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      cancelClose();
      onOpen(menu);
    },
    onPointerLeave: (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      cancelClose();
      closeTimer.current = setTimeout(onClose, CLOSE_DELAY_MS);
    },
  });

  const buttonHandlers = (menu: string) => ({
    onPointerDown: (event: PointerEvent) => {
      lastPointerType.current = event.pointerType;
    },
    // Hovering has already opened the menu, so a mouse click keeps it open
    // instead of closing it. A keyboard click has no detail count.
    onClick: (event: MouseEvent) => {
      const isMouseClick =
        event.detail > 0 && lastPointerType.current === "mouse";
      if (isMouseClick) onOpen(menu);
      else onToggle(menu);
    },
  });

  return { itemHandlers, buttonHandlers };
}
