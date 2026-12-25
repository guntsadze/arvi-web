"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, Loader2, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ConfirmModalProps {
  isOpen: boolean;
  /** The action, as the heading and the confirm button say it. */
  heading: string;
  confirmLabel: string;
  message: string;
  /** What it is about, like the title of a listing. */
  subject: string;
  /** Red, for what cannot be undone. */
  danger?: boolean;
  error?: string | null;
  loading: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmModal = ({
  isOpen,
  heading,
  confirmLabel,
  message,
  subject,
  danger = false,
  error,
  loading,
  onConfirm,
  onCancel,
}: ConfirmModalProps) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onCancel}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 12 }}
          transition={{ type: "spring", damping: 24, stiffness: 300 }}
          className={cn(
            "relative w-full max-w-sm bg-surface-1 border shadow-2xl",
            danger ? "border-error/50" : "border-border",
          )}
        >
          <div className="p-6">
            <div className="flex items-center gap-3 mb-5">
              {danger && (
                <div className="w-8 h-8 bg-error/10 border border-error/50 flex items-center justify-center shrink-0">
                  <AlertTriangle size={16} className="text-error" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p
                  className={cn(
                    "text-[11px] font-mono uppercase tracking-[0.2em]",
                    danger ? "text-error" : "text-text-primary",
                  )}
                >
                  {heading}
                </p>
                <p className="text-[11px] font-mono text-text-secondary mt-0.5 truncate">
                  {subject}
                </p>
              </div>
              <button
                onClick={onCancel}
                aria-label="დახურვა"
                className="text-text-muted hover:text-text-secondary transition-colors shrink-0"
              >
                <X size={14} />
              </button>
            </div>

            <p className="text-text-secondary text-xs font-mono leading-relaxed mb-6 border-l-2 border-border pl-3">
              {message}
            </p>
            {error && <p className="mb-4 text-sm text-error">{error}</p>}

            <div className="flex gap-3">
              <button
                onClick={onCancel}
                className="flex-1 py-2.5 border border-border text-text-secondary font-mono text-[11px] uppercase tracking-wider hover:border-border hover:text-text-primary transition-all"
              >
                გაუქმება
              </button>
              <button
                onClick={onConfirm}
                disabled={loading}
                className={cn(
                  "flex-1 py-2.5 border font-mono text-[11px] uppercase tracking-wider transition-all flex items-center justify-center gap-2 disabled:opacity-60",
                  danger
                    ? "bg-error/10 border-error/50 text-error hover:bg-error hover:text-background"
                    : "bg-primary border-primary text-primary-foreground hover:bg-primary-hover",
                )}
              >
                {loading && <Loader2 size={12} className="animate-spin" />}
                {confirmLabel}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);
