import { useEffect, useEffectEvent, useRef, useState } from "react";
import type { DependencyList, RefObject } from "react";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";

const SCROLL_CHECK_MS = 300;

interface Options<T> {
  /** What scrolls, when it is not the page. */
  containerRef?: RefObject<HTMLElement | null>;
  /** Page one, when the server has already sent it. */
  firstItems?: T[];
}

/**
 * A list that loads its next page near the end of the scroll. When `deps`
 * change, it starts again from page one.
 */
export function useInfiniteScroll<T extends { id: string }>(
  fetchPage: (page: number) => Promise<unknown>,
  deps: DependencyList = [],
  { containerRef, firstItems = [] }: Options<T> = {},
) {
  const [data, setData] = useState<T[]>(firstItems);
  const [loading, setLoading] = useState(firstItems.length === 0);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // A ref, because state is one render behind: a new search would still see
  // that the old one had reached its end. `run` tells their answers apart.
  const progress = useRef({
    run: 0,
    nextPage: 1,
    busy: false,
    ended: false,
  });

  const loadNext = async () => {
    const { run, nextPage, busy, ended } = progress.current;
    if (busy || ended) return;

    progress.current.busy = true;
    setLoading(true);
    try {
      const items = itemsOf<T>(await fetchPage(nextPage));
      if (run !== progress.current.run) return;

      if (items.length === 0) {
        progress.current.ended = true;
        setHasMore(false);
      } else {
        progress.current.nextPage = nextPage + 1;
        setData((prev) => mergeById(prev, items));
      }
    } catch (err) {
      if (run !== progress.current.run) return;
      progress.current.ended = true;
      setError(getApiErrorMessage(err, "ჩატვირთვა ვერ მოხერხდა"));
    }
    progress.current.busy = false;
    setLoading(false);
  };

  const refresh = () => {
    progress.current = {
      run: progress.current.run + 1,
      nextPage: 1,
      busy: false,
      ended: false,
    };
    setData([]);
    setHasMore(true);
    setError(null);
    void loadNext();
  };

  const start = useEffectEvent(() => {
    const isFirstRun = progress.current.run === 0;
    if (!isFirstRun || firstItems.length === 0) return refresh();
    progress.current = { ...progress.current, run: 1, nextPage: 2 };
  });
  useEffect(() => {
    start();
    // The caller lists what its request depends on.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  const loadNearEnd = useEffectEvent(() => {
    if (isNearEnd(containerRef?.current)) void loadNext();
  });
  useEffect(() => {
    const target = containerRef?.current ?? window;
    let lastCheck = 0;

    const handleScroll = () => {
      const now = Date.now();
      if (now - lastCheck < SCROLL_CHECK_MS) return;
      lastCheck = now;
      loadNearEnd();
    };

    target.addEventListener("scroll", handleScroll);
    return () => target.removeEventListener("scroll", handleScroll);
  }, [containerRef]);

  return { data, loading, hasMore, refresh, error };
}

function isNearEnd(container?: HTMLElement | null) {
  if (container) {
    const { scrollTop, clientHeight, scrollHeight } = container;
    return scrollTop + clientHeight >= scrollHeight - 200;
  }
  const { scrollHeight } = document.documentElement;
  return window.innerHeight + window.scrollY >= scrollHeight - 800;
}

/** Lists come as `[…]`, `{ data: […] }` or `{ data: { data: […] } }`. */
function itemsOf<T>(response: unknown): T[] {
  let value = response;
  while (value && !Array.isArray(value)) {
    value = (value as { data?: unknown }).data;
  }
  return (value as T[] | undefined) ?? [];
}

function mergeById<T extends { id: string }>(prev: T[], next: T[]): T[] {
  const byId = new Map([...prev, ...next].map((item) => [item.id, item]));
  return [...byId.values()];
}
