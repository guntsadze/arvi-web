import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { LayoutGrid } from "lucide-react";
import { PhotoStage } from "@/components/ui/gallery/PhotoStage";
import { PhotoViewer } from "@/components/ui/gallery/PhotoViewer";
import type { AttachedMedia } from "@/services/media.service";

interface ChosenPhotoProps {
  photos: AttachedMedia[];
  index: number;
  onChange: (index: number) => void;
  alt: string;
  /** To all photos on the back of the card. */
  onBack: () => void;
}

/** One of the car's photos on the front of its card, with arrows to the rest. */
export function ChosenPhoto({ onBack, ...turning }: ChosenPhotoProps) {
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  return (
    // A swipe turns the photos here, not the cars.
    <div
      className="relative h-full"
      onPointerDown={(event) => event.stopPropagation()}
    >
      <PhotoStage
        {...turning}
        sizes="(max-width: 768px) 92vw, 52vw"
        className="h-full"
        onOpen={() => setIsViewerOpen(true)}
      />
      <button
        type="button"
        aria-label="ყველა ფოტო"
        title="ყველა ფოტო"
        onClick={onBack}
        className="dark absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-md bg-background/80 text-text-primary transition-colors hover:bg-background"
      >
        <LayoutGrid size={18} />
      </button>
      <AnimatePresence>
        {isViewerOpen && (
          <PhotoViewer {...turning} onClose={() => setIsViewerOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
