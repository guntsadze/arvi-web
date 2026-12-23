"use client";

import { useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { garageService } from "@/services/garage.service";
import { getErrorMessage } from "@/lib/error-handler";
import type { GarageSummary } from "@/types/user";

interface CreateGarageModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (garage: GarageSummary) => void;
}

export function CreateGarageModal({
  isOpen,
  onClose,
  onCreated,
}: CreateGarageModalProps) {
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // The page is also rendered on the server, where there is no body to draw into.
  if (typeof document === "undefined") return null;

  const close = () => {
    setName("");
    setError(null);
    onClose();
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      onCreated(await garageService.create({ name: name.trim() }));
      close();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[210] flex items-center justify-center p-4"
        >
          <div
            onClick={submitting ? undefined : close}
            className="absolute inset-0 bg-background/90 backdrop-blur-sm"
          />

          <form
            onSubmit={handleSubmit}
            role="dialog"
            aria-label="ახალი გარაჟი"
            className="glass-card relative w-full max-w-md space-y-5 p-6"
          >
            <button
              type="button"
              onClick={close}
              disabled={submitting}
              className="absolute right-4 top-4 text-text-muted transition-colors hover:text-text-primary disabled:opacity-40"
              aria-label="დახურვა"
            >
              <X size={16} />
            </button>

            <h2 className="text-lg font-black text-text-primary">
              ახალი გარაჟი
            </h2>

            <Input
              label="სახელი"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={40}
              autoFocus
            />

            {error && <p className="text-xs text-error">{error}</p>}

            <Button
              type="submit"
              isLoading={submitting}
              disabled={!name.trim()}
              className="w-full"
            >
              გარაჟის შექმნა
            </Button>
          </form>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
