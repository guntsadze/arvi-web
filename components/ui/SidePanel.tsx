import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

interface SidePanelProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

/** A panel over the right side of the page. */
export function SidePanel({ title, onClose, children }: SidePanelProps) {
  // Outside the page, because it may be a form, which can't hold another one.
  return createPortal(
    <div className="fixed inset-0 z-[220] flex justify-end">
      <div onClick={onClose} className="absolute inset-0 bg-background/80" />
      <div
        role="dialog"
        aria-modal
        aria-label={title}
        // React passes events on to a form around it, which would save itself.
        onSubmit={(event) => event.stopPropagation()}
        className="relative flex h-full w-full max-w-md flex-col gap-5 overflow-y-auto border-l border-border bg-card p-5"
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
      </div>
    </div>,
    document.body,
  );
}
