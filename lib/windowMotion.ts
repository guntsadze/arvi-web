/**
 * How windows come and go, for a `motion` element inside `<AnimatePresence>`.
 * With less motion asked for, only the fading stays.
 */
const quick = { duration: 0.22, ease: "easeOut" } as const;

/** What darkens the page behind a window. */
export const fade = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: quick,
};

/** A panel at the right edge. */
export const fromRight = {
  initial: { x: "100%" },
  animate: { x: 0 },
  exit: { x: "100%" },
  transition: quick,
};

/** What stands at the bottom edge or covers the page from there. */
export const fromBottom = {
  initial: { opacity: 0, y: 48 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 48 },
  transition: quick,
};

/** A window in the middle of the screen. */
export const fromMiddle = {
  initial: { opacity: 0, scale: 0.96, y: 12 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.96, y: 12 },
  transition: quick,
};
