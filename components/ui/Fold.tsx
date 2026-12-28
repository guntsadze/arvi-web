import type { ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export const FOLD_MS = 300;

interface FoldProps {
  isOpen: boolean;
  children: ReactNode;
}

/** Unfolds what is in it down from its place, and folds it back. */
export function Fold({ isOpen, children }: FoldProps) {
  const hasLessMotion = useReducedMotion();
  const duration = hasLessMotion ? 0 : FOLD_MS / 1000;

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration, ease: "easeOut" }}
          className="overflow-hidden"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
