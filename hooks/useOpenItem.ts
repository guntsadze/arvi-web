import { useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";

/**
 * Which item of a list is unfolded. It lives in the address (`?listing=…`), so
 * the browser's back button closes it. Next's search params follow the History
 * API.
 */
export function useOpenItem(param: string) {
  const page = usePathname();
  const openId = useSearchParams().get(param);
  const wasOpenedHere = useRef(false);

  const open = (id: string) => {
    const url = `${page}?${param}=${id}`;
    // Going from one item to the next must not pile up in the history.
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
      window.history.replaceState(null, "", page);
    }
  };

  return { openId, open, close };
}
