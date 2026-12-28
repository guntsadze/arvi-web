import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import type { AttachedMedia } from "@/services/media.service";
import { PhotoStage } from "./PhotoStage";
import { PhotoStrip } from "./PhotoStrip";
import { PhotoViewer } from "./PhotoViewer";

interface PhotoGalleryProps {
  photos: AttachedMedia[];
  /** What the photos show, for the viewer's title and screen readers. */
  alt: string;
  /** For a car: the outline that waits for its photo. */
  bodyType?: string;
}

/** One large photo with the rest in a strip, so its height never grows. */
export function PhotoGallery(props: PhotoGalleryProps) {
  const { photos, alt, bodyType } = props;
  const [chosen, setChosen] = useState(0);
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  if (!photos.length) return null;

  const index = Math.min(chosen, photos.length - 1);
  const turning = { photos, index, onChange: setChosen };

  return (
    <div className="min-w-0 space-y-2">
      <PhotoStage
        {...turning}
        alt={alt}
        bodyType={bodyType}
        sizes="(max-width: 1024px) 100vw, 60vw"
        className="aspect-[16/10] max-h-[60vh] w-full rounded-md"
        onOpen={() => setIsViewerOpen(true)}
      />
      {photos.length > 1 && <PhotoStrip {...turning} />}
      <AnimatePresence>
        {isViewerOpen && (
          <PhotoViewer
            {...turning}
            alt={alt}
            onClose={() => setIsViewerOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
