import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * False on the server and in the first moment after it. For what only the
 * browser knows, like the chosen theme: the two must draw the same page first.
 */
export const useIsInBrowser = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
