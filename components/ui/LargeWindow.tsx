import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { fade, fromMiddle } from "@/lib/windowMotion";
import { cn } from "@/lib/utils";
import { Button } from "./Button";

interface LargeWindowProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
  /** Its size. */
  className: string;
  /** Takes the place of a window that is already there, so it does not come in. */
  isInPlace?: boolean;
}

/**
 * A window in the middle of the page for a form that needs the room. It needs
 * `<AnimatePresence>` around it. Rendered only after a click, so `document` exists.
 */
export function LargeWindow(props: LargeWindowProps) {
  const { title, onClose, children, className, isInPlace = false } = props;

  return createPortal(
    <div className="fixed inset-0 z-[210] flex items-center justify-center p-4">
      <motion.div
        {...fade}
        initial={isInPlace ? false : fade.initial}
        onClick={onClose}
        className="absolute inset-0 behind-window"
      />
      <motion.div
        {...fromMiddle}
        initial={isInPlace ? false : fromMiddle.initial}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn(
          "window-glass thin-scrollbar relative flex max-h-full w-full flex-col overflow-y-auto rounded-md border border-border shadow-2xl",
          className,
        )}
      >
        <div className="flex items-center justify-between gap-4 px-6 pt-4 pb-5">
          <h2 className="min-w-0 truncate text-lg font-bold text-text-primary">
            {title}
          </h2>
          <Button
            variant="secondary"
            onClick={onClose}
            className="w-10 px-0"
            aria-label="დახურვა"
          >
            <X size={16} />
          </Button>
        </div>
        {children}
      </motion.div>
    </div>,
    document.body,
  );
}
