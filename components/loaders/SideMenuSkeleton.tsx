import { Loading, Skeleton } from "@/components/ui/Skeleton";
import { RowsSkeleton } from "./ListSkeletons";

const CARD = "glass rounded-md bg-surface-2/40 dark:bg-white/8";

/** The side menu: three lists, then a row of photos. */
export const SideMenuSkeleton = () => (
  <Loading className="flex flex-1 flex-col gap-2 px-2 pt-2 pb-11">
    {[1, 2, 3].map((list) => (
      <div key={list} className={`${CARD} min-h-24 flex-1 space-y-3 p-3`}>
        <Skeleton className="h-4 w-1/3" />
        <RowsSkeleton count={2} isSquare />
      </div>
    ))}
    <div className={`${CARD} flex h-36 shrink-0 gap-2 overflow-hidden p-3`}>
      {[1, 2, 3, 4].map((photo) => (
        <Skeleton key={photo} className="h-16 w-16 shrink-0" />
      ))}
    </div>
  </Loading>
);
