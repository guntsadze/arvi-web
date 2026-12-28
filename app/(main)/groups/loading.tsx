import { GroupCardsSkeleton } from "@/components/loaders/GroupSkeletons";
import { Skeleton } from "@/components/ui/Skeleton";

export default function GroupsLoading() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Skeleton className="mb-4 h-10" />
      <GroupCardsSkeleton count={4} />
    </div>
  );
}
