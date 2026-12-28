import { Loading, Skeleton } from "@/components/ui/Skeleton";
import { PostsSkeleton } from "./ListSkeletons";

const card =
  "glass overflow-hidden rounded-lg border border-border bg-surface-1";

/** The cards of the groups page. */
export const GroupCardsSkeleton = ({ count }: { count: number }) => (
  <Loading className="grid grid-cols-1 gap-4 sm:grid-cols-2">
    {Array.from({ length: count }, (_, place) => (
      <div key={place} className={card}>
        <Skeleton className="h-36 rounded-none" />
        <div className="space-y-3 p-4">
          <Skeleton className="h-5 w-1/2" />
          <Skeleton className="h-3 w-4/5" />
          <Skeleton className="h-8 w-2/5" />
        </div>
      </div>
    ))}
  </Loading>
);

/** One group: its cover and name, then the posts beside the information. */
export const GroupSkeleton = () => (
  <div className="mx-auto min-h-screen max-w-6xl px-4 py-4">
    <Loading className={card}>
      <Skeleton className="h-40 rounded-none md:h-64" />
      <div className="flex items-center gap-5 p-4">
        <Skeleton className="relative -mt-14 h-24 w-24 shrink-0 border-4 border-surface-1" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-3 w-28" />
        </div>
      </div>
    </Loading>
    <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <Skeleton className="h-48 lg:order-last" />
      <PostsSkeleton count={2} />
    </div>
  </div>
);
