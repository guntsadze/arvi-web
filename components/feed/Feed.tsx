"use client";

import { Suspense, useState } from "react";
import { PostsSkeleton } from "@/components/loaders/ListSkeletons";
import { ProfileCompletenessWidget } from "@/components/profile/ProfileCompletenessWidget";
import { UnifiedPostForm } from "@/components/shared/forms/UnifiedPostForm";
import { useIsInBrowser } from "@/hooks/useIsInBrowser";
import { postsService } from "@/services/posts/posts.service";
import type { FeedActivity } from "@/types/activity.types";
import { EmptyGarageCard } from "./EmptyGarageCard";
import { FeedPosts } from "./FeedPosts";

/** The form for a new post, then the news. */
export function Feed({ firstPosts }: { firstPosts: Promise<FeedActivity[]> }) {
  const [ownPosts, setOwnPosts] = useState(0);
  // False when the visitor comes back from another page: what the server sent
  // is old by then. Asked here, because the list itself may be drawn later.
  const isInBrowser = useIsInBrowser();
  const [isOpening] = useState(!isInBrowser);

  return (
    <>
      <ProfileCompletenessWidget />
      <EmptyGarageCard />
      <UnifiedPostForm
        storageFolder="posts"
        placeholder="გაგვიზიარე..."
        onSave={async (data) => {
          await postsService.createPost(data);
        }}
        onSuccess={() => setOwnPosts((count) => count + 1)}
      />
      {/* The rest of the page doesn't wait for the API. */}
      <Suspense fallback={<PostsSkeleton count={3} />}>
        <FeedPosts
          firstPosts={firstPosts}
          isOpening={isOpening}
          version={ownPosts}
        />
      </Suspense>
    </>
  );
}
