import { use, useState } from "react";
import { PostsSkeleton } from "@/components/loaders/ListSkeletons";
import { FEED_PAGE_SIZE } from "@/constants/feed";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { cn } from "@/lib/utils";
import { activityService } from "@/services/activity.service";
import type { FeedActivity } from "@/types/activity.types";
import { FeedItem } from "./FeedItem";

/** About how many posts are in sight before any scrolling. */
const IN_SIGHT = 2;

interface FeedPostsProps {
  /** What the server drew the page with. */
  firstPosts: Promise<FeedActivity[]>;
  /** Whether the page is being opened: only then are those posts used. */
  isOpening: boolean;
  /** Another number loads the list again. */
  version: number;
}

export function FeedPosts(props: FeedPostsProps) {
  const { firstPosts, isOpening, version } = props;
  const drawn = use(firstPosts);
  const [firstItems] = useState(isOpening ? drawn : []);
  const {
    data: activities,
    loading,
    refresh,
  } = useInfiniteScroll<FeedActivity>(
    (page) => activityService.getFeed({ page, limit: FEED_PAGE_SIZE }),
    [version],
    { firstItems },
  );

  return (
    <>
      {activities.map((activity, index) => (
        <div
          key={activity.id}
          className={cn(
            "empty:hidden",
            // What came with the page is there at once.
            !firstItems.includes(activity) && "rise-in",
          )}
        >
          <FeedItem
            activity={activity}
            refresh={refresh}
            isInSight={index < IN_SIGHT}
          />
        </div>
      ))}

      {loading && <PostsSkeleton count={activities.length > 0 ? 1 : 3} />}

      {!loading && activities.length === 0 && (
        <div className="glass text-center py-24 border border-border bg-surface-1">
          <p className="text-text-secondary text-sm">სიახლეები ჯერ არ არის</p>
        </div>
      )}
    </>
  );
}
