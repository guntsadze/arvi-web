import { useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { fade, fromMiddle } from "@/lib/windowMotion";
import { garageService } from "@/services/garage.service";
import type { GarageSummary } from "@/types/user";

interface GarageNameModalProps {
  /** The garage to rename. Without it the form makes a new one. */
  garage?: GarageSummary;
  onClose: () => void;
  onSaved: (garage: GarageSummary) => void;
}

/** Names a new garage or renames one. Mount it to open it. */
export function GarageNameModal(props: GarageNameModalProps) {
  const { garage, onClose, onSaved } = props;
  const [name, setName] = useState(garage?.name ?? "");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const title = garage ? "გარაჟის სახელი" : "ახალი გარაჟი";

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const input = { name: name.trim() };
      onSaved(
        garage
          ? { ...garage, ...(await garageService.rename(garage.id, input)) }
          : await garageService.create(input),
      );
      onClose();
    } catch (err) {
      setError(getApiErrorMessage(err, "სახელი ვერ შეინახა"));
      setSubmitting(false);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-[210] flex items-center justify-center p-4">
      <motion.div
        {...fade}
        onClick={submitting ? undefined : onClose}
        className="absolute inset-0 behind-window"
      />

      <motion.form
        {...fromMiddle}
        onSubmit={handleSubmit}
        role="dialog"
        aria-label={title}
        className="window-glass rounded-md border border-border shadow-2xl relative w-full max-w-md space-y-5 p-6"
      >
        <button
          type="button"
          onClick={onClose}
          disabled={submitting}
          className="absolute right-4 top-4 text-text-muted transition-colors hover:text-text-primary disabled:opacity-40"
          aria-label="დახურვა"
        >
          <X size={16} />
        </button>

        <h2 className="text-lg font-bold text-text-primary">{title}</h2>

        <Input
          label="სახელი"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={40}
          autoFocus
        />

        {error && <p className="text-sm text-error">{error}</p>}

        <Button
          type="submit"
          isLoading={submitting}
          disabled={!name.trim()}
          className="w-full"
        >
          {garage ? "შენახვა" : "გარაჟის შექმნა"}
        </Button>
      </motion.form>
    </div>,
    document.body,
  );
}
