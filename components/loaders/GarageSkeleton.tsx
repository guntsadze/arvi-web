import { GarageFloor } from "@/components/profile/garage/GarageFloor";
import { Loading, Skeleton } from "@/components/ui/Skeleton";
import { CarPhotoSkeleton } from "./CarSkeletons";

/** The carousel of a garage and the car's name under it, as high as the real one. */
export const GarageSkeleton = () => (
  <Loading className="relative isolate flex flex-1 flex-col justify-center">
    <GarageFloor />
    <div className="flex aspect-[2/1] items-center justify-center gap-[4%] md:aspect-[3/1]">
      <Skeleton className="hidden aspect-[16/10] w-[18%] opacity-60 md:block" />
      <CarPhotoSkeleton className="aspect-[16/10] w-[76%] md:w-[52%]" />
      <Skeleton className="hidden aspect-[16/10] w-[18%] opacity-60 md:block" />
    </div>
    <div className="mt-3 flex h-14 flex-col items-center justify-center gap-2">
      <Skeleton className="h-5 w-44" />
      <Skeleton className="h-3 w-28" />
    </div>
  </Loading>
);

/** The name of the garage above it too. */
export const GaragePageSkeleton = () => (
  <div className="flex flex-1 flex-col gap-4">
    <Skeleton className="mx-auto h-9 w-40" />
    <GarageSkeleton />
  </div>
);
