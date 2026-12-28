import { Loader2 } from "lucide-react";
import { OpenCarPanel } from "@/components/cars/OpenCarPanel";
import { FeedItem } from "@/components/feed/FeedItem";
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
      {groupFollows(data).map(({ activity, followed }) =>
        followed.length > 0 ? (
          <FollowLine
            key={activity.id}
            people={followed}
            createdAt={activity.createdAt}
          />
        ) : (
          <FeedItem key={activity.id} activity={activity} refresh={refresh} />
        ),
      )}
      <OpenCarPanel />
      {loading && (
        <div className="flex justify-center py-12">
          <Loader2 className="animate-spin" aria-label="იტვირთება" />
        </div>
      )}
      {error && <p className="py-12 text-center text-error">{error}</p>}
      {!loading && !error && data.length === 0 && (
        <p className="py-12 text-center text-text-secondary">
          სიახლეები ჯერ არ არის
        </p>
      )}
    </section>
  );
}
