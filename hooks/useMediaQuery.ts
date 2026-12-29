import { useSyncExternalStore } from "react";

/**
 * Whether the window fits the CSS media query right now. Null on the server and
 * in the first moment after it, when the size of the window is not known.
 */
export function useMediaQuery(query: string): boolean | null {
  return useSyncExternalStore<boolean | null>(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => null,
  );
}
