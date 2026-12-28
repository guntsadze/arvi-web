import type { Car } from "@/types/car.types";

/** All photos of a car, starting with the one its owner chose for the cover. */
export function coverFirst(car?: Car | null) {
  const isCover = (photo: { id: string }) => photo.id === car?.coverPhotoId;
  return (car?.photos ?? []).toSorted(
    (a, b) => Number(isCover(b)) - Number(isCover(a)),
  );
}
