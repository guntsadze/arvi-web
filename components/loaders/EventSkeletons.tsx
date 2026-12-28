import { Loading, Skeleton } from "@/components/ui/Skeleton";

/** The rows of the schedule. */
export const EventRowsSkeleton = ({ count }: { count: number }) => (
  <Loading className="space-y-3">
    {Array.from({ length: count }, (_, place) => (
      <div
        key={place}
        className="glass flex items-center gap-4 rounded-md border border-border bg-card p-3"
      >
        <Skeleton className="h-11 w-11 shrink-0" />
        <Skeleton className="h-16 w-20 shrink-0 sm:w-28" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-3 w-2/3" />
        </div>
      </div>
    ))}
  </Loading>
);

/** One event: the photo beside the time and the place. */
export const EventSkeleton = () => (
  <Loading className="@container">
    <div className="grid gap-6 @2xl:grid-cols-2">
      <Skeleton className="aspect-[16/10]" />
      <div className="space-y-4">
        <Skeleton className="h-4 w-3/5" />
        <Skeleton className="h-4 w-4/5" />
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="h-20" />
      </div>
    </div>
  </Loading>
);
