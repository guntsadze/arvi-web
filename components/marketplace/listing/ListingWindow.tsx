import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { fade, fromMiddle } from "@/lib/windowMotion";
import { ListingView } from "./ListingView";

interface ListingWindowProps {
  id: string;
  onClose: () => void;
  /** The owner edited it, marked it as sold or deleted it. */
  onChanged: () => void;
}

/**
 * A listing over the page it was opened from. Under an open chat, so that a
 * buyer can write and look at the car at once. Needs `<AnimatePresence>`.
 */
export function ListingWindow({ id, onClose, onChanged }: ListingWindowProps) {
  return createPortal(
    <div className="fixed inset-0 z-[55] flex items-center justify-center p-4">
      <motion.div
        {...fade}
        onClick={onClose}
        className="absolute inset-0 behind-window"
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="განცხადება"
        {...fromMiddle}
        className="window-glass thin-scrollbar @container relative max-h-full w-full max-w-6xl overflow-y-auto rounded-md border border-border p-4 shadow-2xl"
      >
        {/* Beside the title. In a narrow window the photo is there instead. */}
        <button
          type="button"
          onClick={onClose}
          aria-label="დახურვა"
          className="mb-2 ml-auto block p-1 text-text-secondary transition-colors hover:text-text-primary @xl:absolute @xl:top-7 @xl:right-7 @xl:mb-0"
        >
          <X size={22} />
        </button>
        <ListingView
          id={id}
          onChange={onChanged}
          onRemoved={() => {
            onChanged();
            onClose();
          }}
        />
      </motion.div>
    </div>,
    document.body,
  );
}
