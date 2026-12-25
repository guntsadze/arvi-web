import { CarSilhouette } from "@/components/cars/carForm/CarSilhouette";
import { PhotoGallery } from "@/components/ui/gallery/PhotoGallery";
import type { Car } from "@/types/car.types";

interface CarPhotosProps {
  car?: Car | null;
  /** What the photos show, for the viewer's title and screen readers. */
  alt: string;
}

/** The car's photos, the cover first. Without any, the outline of its body. */
export function CarPhotos({ car, alt }: CarPhotosProps) {
  const isCover = (photo: { id: string }) => photo.id === car?.coverPhotoId;
  const photos = (car?.photos ?? []).toSorted(
    (a, b) => Number(isCover(b)) - Number(isCover(a)),
  );

  if (!photos.length) {
    return (
      <div className="flex aspect-[16/10] max-h-[60vh] w-full items-center justify-center rounded-md bg-surface-2">
        <CarSilhouette bodyType={car?.bodyType ?? ""} />
      </div>
    );
  }
  return <PhotoGallery photos={photos} alt={alt} />;
}
