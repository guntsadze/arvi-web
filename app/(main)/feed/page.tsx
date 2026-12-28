"use client";

import { useEffect } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { toast } from "sonner";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { PostsSkeleton } from "@/components/loaders/ListSkeletons";
import { postsService } from "@/services/posts/posts.service";
import { UnifiedPostForm } from "@/components/shared/forms/UnifiedPostForm";
import { activityService } from "@/services/activity.service";
import { OpenCarPanel } from "@/components/cars/OpenCarPanel";
import { FeedItem } from "@/components/feed/FeedItem";
import { EmptyGarageCard } from "@/components/feed/EmptyGarageCard";
import { ProfileCompletenessWidget } from "@/components/profile/ProfileCompletenessWidget";

export default function FeedPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const {
    data: activities,
    loading,
    refresh,
  } = useInfiniteScroll(
    (page) => activityService.getFeed({ page, limit: 10 }),
    [],
  );

  useEffect(() => {
    if (searchParams.get("restored") === "true") {
      toast.success("კეთილი იყოს დაბრუნება! თქვენი ანგარიში აღდგენილია");
      router.replace(pathname);
    }
  }, [searchParams, router, pathname]);

  return (
    <div className="min-h-screen bg-background relative">
      <div className="relative z-10 max-w-3xl mx-auto py-10 px-4 flex flex-col gap-2">
        <h1 className="sr-only">სიახლეები</h1>

        <ProfileCompletenessWidget />

        <EmptyGarageCard />

        <UnifiedPostForm
          storageFolder="posts"
          placeholder="გაგვიზიარე..."
          onSave={async (data) => {
            await postsService.createPost(data);
          }}
          onSuccess={() => refresh()}
        />

        {activities.map((activity: any) => (
          <div key={activity.id} className="rise-in empty:hidden">
            <FeedItem activity={activity} refresh={refresh} />
          </div>
        ))}

        <OpenCarPanel />

        {loading && <PostsSkeleton count={activities.length > 0 ? 1 : 3} />}

        {!loading && activities.length === 0 && (
          <div className="glass text-center py-24 border border-border bg-surface-1">
            <p className="text-text-secondary text-sm">სიახლეები ჯერ არ არის</p>
          </div>
        )}
      </div>
    </div>
  );
}
