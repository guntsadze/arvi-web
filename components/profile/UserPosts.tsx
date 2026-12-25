"use client";

import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { activityService } from "@/services/activity.service";
import { OpenCarPanel } from "@/components/cars/OpenCarPanel";
import { FeedItem } from "../feed/FeedItem";
import { Loader2 } from "lucide-react";

type Props = {
  userId: string;
};

export function UserPosts({ userId }: Props) {
  const {
    data: activities,
    loading,
    refresh,
  } = useInfiniteScroll(
    (page) => activityService.getByUserId(userId, { page, limit: 10 }),
    [userId],
  );

  return (
    <div className="flex flex-col gap-2">
      {activities.map((activity: any) => (
        <FeedItem key={activity.id} activity={activity} refresh={refresh} />
      ))}
      <OpenCarPanel />
      {loading && (
        <div className="flex flex-col items-center justify-center py-12 gap-4 border-t border-border border-dashed">
          <Loader2 className="animate-spin text-accent" size={32} />
        </div>
      )}
    </div>
  );
}
