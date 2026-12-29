import { useEffect, useEffectEvent } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { fade } from "@/lib/windowMotion";
import type { AttachedMedia } from "@/services/media.service";
import { PhotoStage } from "./PhotoStage";
import { PhotoStrip } from "./PhotoStrip";

interface PhotoViewerProps {
  photos: AttachedMedia[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
  alt: string;
}

/** The photos over the whole screen. Arrow keys turn them, Esc closes. */
export function PhotoViewer(props: PhotoViewerProps) {
  const { photos, index, onChange, onClose, alt } = props;

  const handleKey = useEffectEvent((event: KeyboardEvent) => {
    const last = photos.length - 1;
    if (event.key === "Escape") onClose();
    if (event.key === "ArrowRight") onChange(index === last ? 0 : index + 1);
    if (event.key === "ArrowLeft") onChange(index === 0 ? last : index - 1);
  });
  useEffect(() => {
    const listener = (event: KeyboardEvent) => handleKey(event);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);

  return createPortal(
    <motion.div
      {...fade}
      role="dialog"
      aria-modal
      aria-label={alt}
      className="dark fixed inset-0 z-[230] flex flex-col gap-3 bg-background p-3 text-text-primary"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="truncate font-semibold">{alt}</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="დახურვა"
          className="shrink-0 p-2 text-text-secondary transition-colors hover:text-text-primary"
        >
          <X size={24} />
        </button>
      </div>
      <PhotoStage
        photos={photos}
        index={index}
        onChange={onChange}
        alt={alt}
        sizes="100vw"
        maxHeight={2000}
        className="min-h-0 flex-1 bg-background"
      />
      {photos.length > 1 && (
        <PhotoStrip photos={photos} index={index} onChange={onChange} />
      )}
    </motion.div>,
    document.body,
  );
}
