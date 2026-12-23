"use client";

import { use, useEffect, useState } from "react";
import { Loader2, Lock } from "lucide-react";
import { GroupHeader } from "@/components/groups/GroupHeader";
import { GroupPosts } from "@/components/groups/GroupPosts";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { groupsService } from "@/services/groups.service";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/userSlice";
import { GroupPrivacy, type Group } from "@/types/groups.types";

export default function GroupPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const currentUser = useAppSelector(selectCurrentUser);
  const [group, setGroup] = useState<Group | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    groupsService
      .getGroupBySlug(slug)
      .then((res) => setGroup(res.data || res))
      .catch((err: unknown) =>
        setError(getApiErrorMessage(err, "ჯგუფი ვერ მოიძებნა")),
      );
  }, [slug]);

  if (!group)
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        {error ? (
          <p className="text-text-primary">{error}</p>
        ) : (
          <Loader2 className="animate-spin text-accent" size={40} />
        )}
      </div>
    );

  const canRead = group.privacy === GroupPrivacy.PUBLIC || group.isMember;

  return (
    <div className="min-h-screen bg-background relative">
      {/* BACKGROUND DECORATIONS */}
      <div
        className="fixed inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #44403c 1px, transparent 1px), linear-gradient(to bottom, #44403c 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />
      <div className="fixed top-0 left-0 w-full h-1 bg-accent/20 shadow-[0_0_20px_rgba(245,158,11,0.3)] animate-scan opacity-20 pointer-events-none z-50" />

      <GroupHeader group={group} isOwner={currentUser?.id === group.ownerId} />

      <div className="max-w-6xl mx-auto px-4 py-12 flex justify-center">
        {canRead ? (
          <GroupPosts group={group} />
        ) : (
          <div className="flex items-center gap-3 text-text-primary">
            <Lock size={18} className="text-text-muted" />
            ეს ჯგუფი დახურულია
          </div>
        )}
      </div>
    </div>
  );
}
