import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { fade, fromRight } from "@/lib/windowMotion";

interface SidePanelProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
  /** For a panel with photos in it. */
  wide?: boolean;
  /** Takes the place of a panel that is already there, so it does not slide in. */
  isInPlace?: boolean;
}

/** A panel over the right side of the page. It needs `<AnimatePresence>` around it. */
export function SidePanel(props: SidePanelProps) {
  const { title, onClose, children, wide = false } = props;
  const { isInPlace = false } = props;

  // Outside the page, because it may be a form, which can't hold another one.
  return createPortal(
    <div className="fixed inset-0 z-[220] flex justify-end overflow-hidden">
      <motion.div
        {...fade}
        initial={isInPlace ? false : fade.initial}
        onClick={onClose}
        className="absolute inset-0 behind-window"
      />
      <motion.div
        {...fromRight}
        initial={isInPlace ? false : fromRight.initial}
        role="dialog"
        aria-modal
        aria-label={title}
        // React passes events on to a form around it, which would save itself.
        onSubmit={(event) => event.stopPropagation()}
        className={cn(
          "relative flex h-full w-full flex-col gap-5 overflow-y-auto window-glass border-l border-border p-5",
          wide ? "max-w-2xl" : "max-w-md",
        )}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-text-primary">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="დახურვა"
            className="text-text-muted transition-colors hover:text-text-primary"
          >
            <X size={20} />
          </button>
        </div>
        {children}
      </motion.div>
    </div>,
    document.body,
  );
}
