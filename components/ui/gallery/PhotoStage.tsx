import { useRef, type TouchEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AttachedMedia } from "@/services/media.service";

const SWIPE_PX = 40;

interface PhotoStageProps {
  photos: AttachedMedia[];
  index: number;
  onChange: (index: number) => void;
  alt: string;
  sizes: string;
  className?: string;
  /** Opens the photo in full size. Without it a click does nothing. */
  onOpen?: () => void;
}

/** One large photo or video, with arrows, swiping and "3 / 24". */
export function PhotoStage(props: PhotoStageProps) {
  const { photos, index, onChange, alt, sizes, className, onOpen } = props;
  const touchStart = useRef(0);
  const photo = photos[index];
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
          src={photo.url}
          alt={`${alt}, ფოტო ${index + 1}`}
          fill
          sizes={sizes}
          onClick={onOpen}
          className={cn("object-contain", onOpen && "cursor-zoom-in")}
        />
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
