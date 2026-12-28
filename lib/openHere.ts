import type { MouseEvent } from "react";

/**
 * For a link that opens something on the same page. With a key held down it
 * stays an ordinary link, so it can still go to a new tab.
 */
export function openHere(event: MouseEvent, open: () => void) {
  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  open();
}
