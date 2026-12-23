"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, Loader2, Trash2, X } from "lucide-react";

export const DeleteListingModal = ({
  isOpen,
  title,
  onConfirm,
  onCancel,
  loading,
}: {
  isOpen: boolean;
  title: string;
  onConfirm: () => void;
  onCancel: () => void;
  loading: boolean;
}) => (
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
          className="relative w-full max-w-sm bg-surface-1 border border-error/50 shadow-2xl"
        >
          {/* Red top accent */}
          <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-error to-transparent" />

          <div className="p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 bg-error/10 border border-error/50 flex items-center justify-center shrink-0">
                <AlertTriangle size={16} className="text-error" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-error">
                  განცხადების წაშლა
                </p>
                <p className="text-[11px] font-mono text-text-secondary mt-0.5 truncate">
                  {title}
                </p>
              </div>
              <button
                onClick={onCancel}
                className="text-text-muted hover:text-text-secondary transition-colors shrink-0"
              >
                <X size={14} />
              </button>
            </div>

            <p className="text-text-secondary text-xs font-mono leading-relaxed mb-6 border-l-2 border-error/50 pl-3">
              განცხადება სამუდამოდ წაიშლება. მანქანა გარაჟში დარჩება.
            </p>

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
                className="flex-1 py-2.5 bg-error/10 border border-error/50 hover:bg-error text-error hover:text-white font-mono text-[11px] uppercase tracking-wider transition-all flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 size={12} className="animate-spin" />
                ) : (
                  <Trash2 size={12} />
                )}
                {loading ? "იშლება..." : "წაშლა"}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);
