import { useEffect, type RefObject } from "react";
import { useReducedMotion } from "framer-motion";
import { FOLD_MS } from "@/components/ui/Fold";

/**
 * While a row unfolds, brings it to the top of its list: unfolded it is about
 * as tall as the list. Step by step, because rows above may be folding.
 */
export function useKeepOnTop(
  row: RefObject<HTMLElement | null>,
  isOpen: boolean,
) {
  const hasLessMotion = useReducedMotion();

  useEffect(() => {
    const item = row.current;
    const list = item?.closest("[data-side-list]");
    if (!isOpen || !item || !list) return;

    const start = performance.now();
    let frame = 0;
    const step = () => {
      const elapsed = performance.now() - start;
      const progress = hasLessMotion ? 1 : Math.min(elapsed / FOLD_MS, 1);
      const distance =
        item.getBoundingClientRect().top - list.getBoundingClientRect().top;
      list.scrollTop += distance * progress;

      // The unfolding may end a moment later than the count here.
      if (elapsed < FOLD_MS + 50) {
        frame = requestAnimationFrame(step);
        return;
      }
      // On a low screen the list itself may be out of sight.
      item.scrollIntoView({
        block: "nearest",
        behavior: hasLessMotion ? "auto" : "smooth",
      });
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [row, isOpen, hasLessMotion]);
}
