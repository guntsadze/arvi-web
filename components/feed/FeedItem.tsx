import { PostCard } from "@/components/posts/PostCard";
import { CarAddedCard } from "../cars/CarAddedCard";
import { AvatarChangedCard } from "../user/AvatarChangedCard";
import { CoverChangedCard } from "../user/CoverChangedCard";
import { ListingCard } from "../marketplace/ListingCard";
import { FollowCard } from "../social/FollowCard";

export function FeedItem({
  activity,
  refresh,
  isInSight,
}: {
  activity: any;
  refresh: () => void;
  /** In sight as soon as the page opens, so its photo comes first. */
  isInSight?: boolean;
}) {
  switch (activity.type) {
    case "POST_CREATED":
      return (
        <PostCard activity={activity} refresh={refresh} isInSight={isInSight} />
      );

    case "POST_UPDATED":
      return (
        <PostCard activity={activity} refresh={refresh} isInSight={isInSight} />
      );

    case "CAR_ADDED":
      return <CarAddedCard activity={activity} isInSight={isInSight} />;

    case "CAR_UPDATED":
      return <CarAddedCard activity={activity} isInSight={isInSight} />;

    case "AVATAR_CHANGED":
      return <AvatarChangedCard activity={activity} refresh={refresh} />;

    case "COVER_CHANGED":
      return <CoverChangedCard activity={activity} refresh={refresh} />;

    case "LISTING_CREATED":
      return <ListingCard activity={activity} />;

    case "LISTING_UPDATED":
      return <ListingCard activity={activity} />;

    case "MODIFICATION_ADDED":
      return (
        <div className="glass border border-border bg-surface-1 p-5 rounded">
          <div className="flex items-center gap-3 mb-3">
            <img
              src={activity.user.avatar?.url}
              className="w-8 h-8 rounded-full object-cover"
            />
            <span className="text-text-secondary text-sm">
              {activity.user.username}
            </span>
            <span className="text-text-secondary text-sm">
              added a modification
            </span>
          </div>
          <p className="text-accent">🔧 {activity.modification.name}</p>
          {activity.modification.hpGain && (
            <p className="text-success text-sm mt-1">
              +{activity.modification.hpGain} HP
            </p>
          )}
        </div>
      );

    case "FOLLOW":
      return <FollowCard activity={activity} />;

    default:
      return null;
  }
}
