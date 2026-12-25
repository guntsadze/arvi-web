import { useEffect, useRef } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AttachedMedia } from "@/services/media.service";

interface PhotoStripProps {
  photos: AttachedMedia[];
  index: number;
  onChange: (index: number) => void;
}

/** All photos in one row that scrolls sideways, however many there are. */
export function PhotoStrip({ photos, index, onChange }: PhotoStripProps) {
  const strip = useRef<HTMLDivElement>(null);

  // Not scrollIntoView: that would move the page too when the strip is off screen.
  useEffect(() => {
    const row = strip.current;
    const tile = row?.children[index] as HTMLElement | undefined;
    if (!row || !tile) return;
    const middle = tile.offsetLeft - (row.clientWidth - tile.clientWidth) / 2;
    row.scrollTo({ left: middle, behavior: "smooth" });
  }, [index]);

  return (
    <div ref={strip} className="relative flex gap-2 overflow-x-auto pb-1">
      {photos.map((photo, position) => (
        <button
          key={photo.id}
          type="button"
          onClick={() => onChange(position)}
          aria-label={`ფოტო ${position + 1}`}
          aria-current={position === index}
          className={cn(
            "relative h-14 w-20 shrink-0 overflow-hidden rounded-md border-2 transition-opacity",
            position === index
              ? "border-highlight"
              : "border-transparent opacity-60 hover:opacity-100",
          )}
        >
          <StripPhoto photo={photo} />
        </button>
      ))}
    </div>
  );
}

function StripPhoto({ photo }: { photo: AttachedMedia }) {
  if (photo.mediaType === "VIDEO" && !photo.thumbnailUrl) {
    return (
      <span className="flex h-full items-center justify-center bg-surface-2 text-text-primary">
        <Play size={18} />
      </span>
    );
  }
  return (
    <Image
      src={photo.thumbnailUrl ?? photo.url}
      alt=""
      fill
      sizes="80px"
      className="object-cover"
    />
  );
}
