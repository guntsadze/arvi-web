import { EventRowsSkeleton } from "@/components/loaders/EventSkeletons";
import { Skeleton } from "@/components/ui/Skeleton";

export default function EventsLoading() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Skeleton className="mb-8 h-10" />
      <EventRowsSkeleton count={5} />
    </div>
  );
}
