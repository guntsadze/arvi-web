import { EventSkeleton } from "@/components/loaders/EventSkeletons";
import { Skeleton } from "@/components/ui/Skeleton";

export default function EventLoading() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Skeleton className="mx-auto mb-8 h-10 w-1/2" />
      <EventSkeleton />
    </div>
  );
}
