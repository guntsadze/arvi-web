import { Skeleton } from "@/components/ui/Skeleton";
import { PeopleRoom } from "@/components/user/garages/PeopleRoom";
import { GarageSkeleton } from "./GarageSkeleton";

/** The people page before anyone is known. */
export const PeopleSkeleton = () => (
  <PeopleRoom
    heading={
      <div className="flex items-center justify-center gap-3">
        <Skeleton className="h-14 w-14 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-3 w-52" />
        </div>
      </div>
    }
    garage={<GarageSkeleton />}
    strip={
      <div className="flex justify-center gap-2 overflow-hidden px-4 py-2">
        {Array.from({ length: 10 }, (_, place) => (
          <div key={place} className="w-19 shrink-0">
            <Skeleton className="mx-auto h-14 w-14 rounded-full" />
            <Skeleton className="mx-auto mt-2 h-4 w-12" />
          </div>
        ))}
      </div>
    }
  />
);
