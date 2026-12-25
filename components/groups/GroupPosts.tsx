"use client";

import { Loader2, Terminal } from "lucide-react";
import { GroupPostCard } from "@/components/groups/GroupPostCard";
import { UnifiedPostForm } from "@/components/shared/forms/UnifiedPostForm";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { groupsService } from "@/services/groups.service";
import type { Group, GroupPost } from "@/types/groups.types";

/** Mount only for viewers who may read the group; others get an API error. */
export function GroupPosts({ group }: { group: Group }) {
  const {
    data: posts,
    loading,
    refresh,
  } = useInfiniteScroll<GroupPost>(
    (page) => groupsService.getGroupPosts(group.id, { page, limit: 10 }),
    [group.id],
  );

  return (
    <div className="w-full lg:w-[60%] flex flex-col gap-2">
      <UnifiedPostForm
        storageFolder="group-posts"
        placeholder="გაგვიზიარე..."
        onSave={async (data) => {
          await groupsService.createGroupPost(group.id, data);
        }}
        onSuccess={() => refresh()}
      />

      <div className="flex flex-col gap-2">
        {[...posts]
          .sort((a, b) => Number(b.isPinned) - Number(a.isPinned))
          .map((post) => (
            <GroupPostCard
              key={post.id}
              post={post}
              refresh={refresh}
              myRole={group.memberRole}
            />
          ))}

        {loading && (
          <div className="flex justify-center py-10">
            <Loader2 className="animate-spin text-accent" size={30} />
          </div>
        )}

        {!loading && posts.length === 0 && (
          <div className="border border-border bg-surface-1 p-20 text-center">
            <Terminal className="mx-auto mb-4 text-text-secondary" size={30} />
            <p className="text-sm text-text-primary">პოსტები ჯერ არ არის</p>
          </div>
        )}
      </div>
    </div>
  );
}
