import { PostsSkeleton } from "@/components/loaders/ListSkeletons";
import { Skeleton } from "@/components/ui/Skeleton";

/** The feed, and any page that has no loading.tsx of its own. */
export default function FeedLoading() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-2 px-4 py-10">
      <Skeleton className="h-14" />
      <PostsSkeleton count={3} />
    </div>
  );
}
