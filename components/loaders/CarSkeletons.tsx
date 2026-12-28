import { CarSilhouette } from "@/components/cars/carForm/CarSilhouette";
import { Loading, Skeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/utils";

/** The place of a car's photo. Give it a size. */
export const CarPhotoSkeleton = ({ className }: { className: string }) => (
  <div
    className={cn(
      "flex items-center justify-center rounded-md bg-surface-2",
      className,
    )}
  >
    <div className="flex w-3/4 max-w-72 justify-center">
      <CarSilhouette bodyType="" isDrawing />
    </div>
  </div>
);

/** The cards of the market. */
export const ListingTilesSkeleton = ({ count }: { count: number }) => (
  <Loading className="grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-6">
    {Array.from({ length: count }, (_, place) => (
      <div
        key={place}
        className="glass rounded-lg border border-border bg-surface-1 p-4"
      >
        <Skeleton className="h-5 w-3/5" />
        <Skeleton className="mt-2 h-4 w-2/5" />
        <CarPhotoSkeleton className="my-4 aspect-3/2" />
        <Skeleton className="h-5 w-1/3" />
      </div>
    ))}
  </Loading>
);

/** The rows of the cars list. */
export const CarRowsSkeleton = ({ count }: { count: number }) => (
  <Loading className="glass divide-y divide-border overflow-hidden rounded-md border border-border bg-surface-1">
    {Array.from({ length: count }, (_, place) => (
      <div key={place} className="flex items-center gap-4 px-4 py-3">
        <CarPhotoSkeleton className="aspect-[16/10] w-28 shrink-0 sm:w-36" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-2/5" />
          <Skeleton className="h-3 w-1/4" />
        </div>
      </div>
    ))}
  </Loading>
);

/** One car or listing with everything about it: the photo and the facts. */
export const OpenCarSkeleton = ({ className }: { className?: string }) => (
  <Loading className={cn("@container", className)}>
    <div className="grid gap-6 @xl:grid-cols-[minmax(0,17fr)_minmax(15rem,10fr)]">
      <CarPhotoSkeleton className="aspect-[16/10] max-h-[60vh] w-full" />
      <div className="space-y-4">
        <Skeleton className="h-7 w-4/5" />
        <Skeleton className="h-5 w-2/5" />
        <div className="grid grid-cols-2 gap-4 pt-2">
          {Array.from({ length: 6 }, (_, place) => (
            <Skeleton key={place} className="h-9" />
          ))}
        </div>
        <Skeleton className="h-10" />
      </div>
    </div>
  </Loading>
);
