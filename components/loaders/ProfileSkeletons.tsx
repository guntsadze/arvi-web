import { Loading, Skeleton } from "@/components/ui/Skeleton";
import { GaragePageSkeleton } from "./GarageSkeleton";

/** Someone's page: the cover, the photo and the name, then the garage. */
export const ProfileSkeleton = () => (
  <div className="mx-auto min-h-screen max-w-6xl space-y-10 px-4 pt-4 pb-10">
    <Loading className="glass overflow-hidden rounded-lg border border-border bg-surface-1">
      <Skeleton className="h-36 rounded-none md:h-56" />
      <div className="flex flex-col items-center gap-3 px-4 pb-5">
        <Skeleton className="relative -mt-14 h-30 w-30 rounded-full border-4 border-surface-1" />
        <Skeleton className="h-7 w-52" />
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-4 w-64" />
      </div>
    </Loading>
    <GaragePageSkeleton />
  </div>
);

/** One page of the settings: a cover with the form under it. */
export const SettingsSkeleton = () => (
  <Loading className="space-y-6">
    <Skeleton className="h-44" />
    <div className="glass-card space-y-5 p-6">
      {["w-1/3", "w-1/2", "w-2/5", "w-3/5", "w-1/4"].map((width) => (
        <div key={width} className={width}>
          <Skeleton className="h-4" />
        </div>
      ))}
    </div>
  </Loading>
);
