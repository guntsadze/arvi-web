import { Loading, Skeleton } from "@/components/ui/Skeleton";
import { CarPhotoSkeleton } from "./CarSkeletons";

/** The form of a car while the car to edit is on its way. */
export const CarFormSkeleton = () => (
  <Loading className="space-y-4">
    <CarPhotoSkeleton className="aspect-[16/10]" />
    <div className="grid grid-cols-2 gap-3">
      {Array.from({ length: 8 }, (_, place) => (
        <Skeleton key={place} className="h-12" />
      ))}
    </div>
  </Loading>
);
