import Image from "next/image";
import { Play } from "lucide-react";
import { coverFirst } from "@/components/cars/coverFirst";
import { Loading, Skeleton } from "@/components/ui/Skeleton";
import type { Car } from "@/types/car.types";

const GRID = "grid grid-cols-3 gap-2 @lg:grid-cols-4";

interface BackPhotosProps {
  car: Car | null;
  onPhoto: (index: number) => void;
}

/** Every photo as a small one. A click shows it on the front of the card. */
export function BackPhotos({ car, onPhoto }: BackPhotosProps) {
  if (!car) {
    return (
      <Loading className={GRID}>
        {Array.from({ length: 8 }, (_, place) => (
          <Skeleton key={place} className="aspect-[4/3]" />
        ))}
      </Loading>
    );
  }

  return (
    <div className={GRID}>
      {coverFirst(car).map((photo, index) => {
        const isVideo = photo.mediaType === "VIDEO";
        const url = photo.thumbnailUrl ?? (isVideo ? null : photo.url);
        return (
          <button
            key={photo.id}
            type="button"
            aria-label={`ფოტო ${index + 1}`}
            onClick={() => onPhoto(index)}
            className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-md bg-surface-2 transition-opacity hover:opacity-80"
          >
            {url ? (
              <Image
                src={url}
                alt=""
                fill
                sizes="(max-width: 768px) 30vw, 13vw"
                className="object-cover"
              />
            ) : (
              <Play size={20} />
            )}
          </button>
        );
      })}
    </div>
  );
}
