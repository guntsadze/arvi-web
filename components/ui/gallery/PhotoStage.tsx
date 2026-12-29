import { useRef, useState, type TouchEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CarSilhouette } from "@/components/cars/carForm/CarSilhouette";
import { limitHeight } from "@/lib/limitHeight";
import { cn } from "@/lib/utils";
import type { AttachedMedia } from "@/services/media.service";

const SWIPE_PX = 40;

interface PhotoStageProps {
  photos: AttachedMedia[];
  index: number;
  onChange: (index: number) => void;
  alt: string;
  sizes: string;
  /** How high a photo is needed, in pixels of a sharp screen. */
  maxHeight?: number;
  className?: string;
  /** For a car: its outline draws itself until the photo has come. */
  bodyType?: string;
  /** Opens the photo in full size. Without it a click does nothing. */
  onOpen?: () => void;
}

/** One large photo or video, with arrows, swiping and "3 / 24". */
export function PhotoStage(props: PhotoStageProps) {
  const { photos, index, onChange, alt, sizes, className, onOpen } = props;
  const { bodyType, maxHeight = 1000 } = props;
  // The ones that have come. A photo turned back to shows at once.
  const [loadedIds, setLoadedIds] = useState<string[]>([]);
  const touchStart = useRef(0);
  const photo = photos[index];
  const isLoaded = loadedIds.includes(photo.id);
  const showPhoto = () => setLoadedIds((ids) => [...ids, photo.id]);
  const step = (by: number) =>
    onChange((index + by + photos.length) % photos.length);

  const handleTouchEnd = (event: TouchEvent) => {
    const moved = event.changedTouches[0].clientX - touchStart.current;
    if (photos.length > 1 && Math.abs(moved) > SWIPE_PX)
      step(moved < 0 ? 1 : -1);
  };

  return (
    <div
      onTouchStart={(event) => {
        touchStart.current = event.touches[0].clientX;
      }}
      onTouchEnd={handleTouchEnd}
      // What lies over a photo is always in the dark colours.
      className={cn("dark relative overflow-hidden bg-surface-2", className)}
    >
      {photo.mediaType === "VIDEO" ? (
        <video
          key={photo.id}
          src={photo.url}
          controls
          playsInline
          className="h-full w-full object-contain"
        />
      ) : (
        <Image
          key={photo.id}
          src={limitHeight(photo.url, maxHeight)}
          alt={`${alt}, ფოტო ${index + 1}`}
          fill
          sizes={sizes}
          onClick={onOpen}
          onLoad={showPhoto}
          // Then its description shows in its place.
          onError={showPhoto}
          className={cn(
            "object-contain transition-opacity duration-300 motion-reduce:transition-none",
            !isLoaded && "opacity-0",
            onOpen && "cursor-zoom-in",
          )}
        />
      )}
      {bodyType !== undefined && !isLoaded && photo.mediaType !== "VIDEO" && (
        <div className="pointer-events-none absolute inset-0 m-auto flex h-fit w-1/2 max-w-80 justify-center">
          <CarSilhouette bodyType={bodyType} isDrawing />
        </div>
      )}

      {photos.length > 1 && (
        <>
          <Arrow side="left" onClick={() => step(-1)} />
          <Arrow side="right" onClick={() => step(1)} />
          <span className="pointer-events-none absolute top-3 right-3 rounded-md bg-background/80 px-2 py-1 text-xs font-semibold text-text-primary">
            {index + 1} / {photos.length}
          </span>
        </>
      )}
    </div>
  );
}

interface ArrowProps {
  side: "left" | "right";
  onClick: () => void;
}

function Arrow({ side, onClick }: ArrowProps) {
  const isLeft = side === "left";
  const Icon = isLeft ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isLeft ? "წინა ფოტო" : "შემდეგი ფოტო"}
      className={cn(
        "absolute top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/80 text-text-primary transition-colors hover:bg-background",
        isLeft ? "left-3" : "right-3",
      )}
    >
      <Icon size={22} />
    </button>
  );
}
