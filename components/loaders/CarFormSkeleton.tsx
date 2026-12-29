import { CAR_FORM_COLUMNS } from "@/components/cars/carForm/carFormColumns";
import { Loading, Skeleton } from "@/components/ui/Skeleton";
import { CarPhotoSkeleton } from "./CarSkeletons";

const Fields = () => (
  <div className="space-y-4">
    {Array.from({ length: 6 }, (_, place) => (
      <Skeleton key={place} className="h-10" />
    ))}
  </div>
);

/** The form of a car while the car to edit is on its way. */
export const CarFormSkeleton = () => (
  <Loading className="@container px-6 pb-5">
    <div className={CAR_FORM_COLUMNS}>
      <Fields />
      <CarPhotoSkeleton className="order-first h-80 @3xl:order-none" />
      <Fields />
    </div>
    <div className="mt-5 grid gap-4 @3xl:grid-cols-4">
      {Array.from({ length: 4 }, (_, place) => (
        <Skeleton key={place} className="h-10" />
      ))}
    </div>
    <Skeleton className="mt-4 h-10" />
  </Loading>
);
