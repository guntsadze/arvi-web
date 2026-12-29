import { CarImage } from "@/components/cars/CarImage";
import { CarSilhouette } from "@/components/cars/carForm/CarSilhouette";
import { cn } from "@/lib/utils";

interface CoverPhotoProps {
  photo?: { url: string } | null;
  /** How wide the photo gets on the screen, for `next/image`. */
  sizes: string;
  /** The shape of the outline that stands in for the photo. */
  bodyType?: string | null;
  /** In sight as soon as the page opens, so it comes first and without a fade. */
  isInSight?: boolean;
  /** Sets the height. */
  className: string;
}

/** The wide photo of a profile, a group or a car, or the outline of a car. */
export function CoverPhoto({
  photo,
  sizes,
  bodyType,
  isInSight,
  className,
}: CoverPhotoProps) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-surface-2",
        className,
      )}
    >
      {photo ? (
        // Another photo starts with the outline again.
        <CarImage
          key={photo.url}
          src={photo.url}
          sizes={sizes}
          bodyType={bodyType}
          isInSight={isInSight}
        />
      ) : (
        <div className="flex w-52 justify-center">
          <CarSilhouette bodyType={bodyType ?? ""} />
        </div>
      )}
    </div>
  );
}
