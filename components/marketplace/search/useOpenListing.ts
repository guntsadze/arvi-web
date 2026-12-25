import { useRef } from "react";
import { useSearchParams } from "next/navigation";

const MARKET = "/marketplace";

/**
 * Which listing is open in the list. It lives in the address, so the browser's
 * back button closes it. Next's search params follow the History API.
 */
export function useOpenListing() {
  const openId = useSearchParams().get("listing");
  const wasOpenedHere = useRef(false);

  const open = (id: string) => {
    const url = `${MARKET}?listing=${id}`;
    // Going from one listing to the next must not pile up in the history.
    if (openId) {
      window.history.replaceState(null, "", url);
    } else {
      window.history.pushState(null, "", url);
      wasOpenedHere.current = true;
    }
  };

  const close = () => {
    if (wasOpenedHere.current) {
      wasOpenedHere.current = false;
      window.history.back();
    } else {
      window.history.replaceState(null, "", MARKET);
    }
  };

  return { openId, open, close };
}
