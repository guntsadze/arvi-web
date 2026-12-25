import { usePathname, useSearchParams } from "next/navigation";

/**
 * Which item of a list is unfolded. It lives in the address (`?listing=…`), so
 * the browser's back button closes it. Next's search params follow the History
 * API.
 */
export function useOpenItem(param: string) {
  const page = usePathname();
  const openId = useSearchParams().get(param);

  const open = (id: string) => {
    const url = `${page}?${param}=${id}`;
    // Going from one item to the next must not pile up in the history.
    if (openId) {
      window.history.replaceState({ openedHere: wasOpenedHere() }, "", url);
    } else {
      window.history.pushState({ openedHere: true }, "", url);
    }
  };

  const close = () => {
    if (wasOpenedHere()) {
      window.history.back();
    } else {
      window.history.replaceState(null, "", page);
    }
  };

  return { openId, open, close };
}

/**
 * True when the list itself is one step back. False when a link from another
 * page led straight to the item: going back would leave the list.
 */
const wasOpenedHere = () => Boolean(window.history.state?.openedHere);
