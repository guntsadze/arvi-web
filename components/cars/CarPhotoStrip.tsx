import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Car } from "@/types/car.types";

/** A car as the feed sends it: with its first four photos and their count. */
export type FeedCar = Pick<
  Car,
  "id" | "make" | "model" | "year" | "mileage" | "fuelType" | "transmission"
> & {
  likesCount: number;
  likes?: { userId: string }[];
  coverPhoto?: FeedPhoto | null;
  photos: FeedPhoto[];
  _count: { photos: number };
};

interface FeedPhoto {
  id: string;
  url: string;
}

const MAX_SHOWN = 4;

/** Fewer photos are wider, so that the row stays about as low as four. */
const LAYOUTS = [
  "grid-cols-1 *:aspect-[21/9]",
  "grid-cols-2 *:aspect-video",
  "grid-cols-3 *:aspect-[4/3]",
  "grid-cols-4 *:aspect-[4/3]",
];

interface CarPhotoStripProps {
  car: FeedCar;
  /** In sight as soon as the page opens: these come before other photos. */
  isInSight?: boolean;
}

/** Up to four photos in a row, the cover first; the last one counts the rest. */
export function CarPhotoStrip({ car, isInSight }: CarPhotoStripProps) {
  const { coverPhoto, photos, _count } = car;
  const others = photos.filter(({ id }) => id !== coverPhoto?.id);
  const shown = (coverPhoto ? [coverPhoto, ...others] : others).slice(
    0,
    MAX_SHOWN,
  );
  if (shown.length === 0) return null;
  // The photo under the number counts too: it can hardly be seen.
  const hidden =
    _count.photos > shown.length ? _count.photos - shown.length + 1 : 0;

  // The feed is 672px wide inside a card, or the whole width of a phone.
  const sizes = `(max-width: 768px) ${Math.ceil(100 / shown.length)}vw, ${Math.ceil(672 / shown.length)}px`;

  return (
    // Lets clicks through to the card's link, which lies under the photos.
    <div
      className={cn(
        "pointer-events-none grid gap-1.5",
        LAYOUTS[shown.length - 1],
      )}
    >
      {shown.map(({ id, url }, index) => (
        <div
          key={id}
          className="dark relative overflow-hidden rounded-md bg-surface-2"
        >
          <Image
            src={url}
            alt=""
            fill
            sizes={sizes}
            priority={isInSight}
            className="object-cover"
          />
          {hidden > 0 && index === shown.length - 1 && (
            <span className="absolute inset-0 flex items-center justify-center bg-background/70 text-lg font-semibold text-text-primary">
              +{hidden}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
