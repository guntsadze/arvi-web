import { OpenCarPanel } from "@/components/cars/OpenCarPanel";
import { FeedItem } from "@/components/feed/FeedItem";
import { PostsSkeleton } from "@/components/loaders/ListSkeletons";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { activityService } from "@/services/activity.service";
import { FollowLine } from "./FollowLine";
import { groupFollows, type Activity } from "./groupFollows";

const PAGE_SIZE = 10;

/** What a person did lately. */
export function ProfileNews({ userId }: { userId: string }) {
  const { data, loading, error, refresh } = useInfiniteScroll<Activity>(
    (page) => activityService.getByUserId(userId, { page, limit: PAGE_SIZE }),
    [userId],
  );

  return (
    <section className="min-w-0 flex-1 space-y-3">
      <h2 className="text-lg font-semibold text-text-primary">სიახლეები</h2>
      {groupFollows(data).map(({ activity, followed }) => (
        <div key={activity.id} className="rise-in empty:hidden">
          {followed.length > 0 ? (
            <FollowLine people={followed} createdAt={activity.createdAt} />
          ) : (
            <FeedItem activity={activity} refresh={refresh} />
          )}
        </div>
      ))}
      <OpenCarPanel />
      {loading && <PostsSkeleton count={data.length > 0 ? 1 : 2} />}
      {error && <p className="py-12 text-center text-error">{error}</p>}
      {!loading && !error && data.length === 0 && (
        <p className="py-12 text-center text-text-secondary">
          სიახლეები ჯერ არ არის
        </p>
      )}
    </section>
  );
}
