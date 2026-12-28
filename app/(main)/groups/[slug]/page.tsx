"use client";

import { use, useEffect, useState } from "react";
import { Loader2, Lock } from "lucide-react";
import { GroupHeader } from "@/components/groups/GroupHeader";
import { GroupInfo } from "@/components/groups/GroupInfo";
import { GroupInfoForm } from "@/components/groups/GroupInfoForm";
import { GroupPosts } from "@/components/groups/GroupPosts";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { groupsService } from "@/services/groups.service";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/userSlice";
import {
  GroupMemberRole,
  GroupPrivacy,
  type Group,
} from "@/types/groups.types";

export default function GroupPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const currentUser = useAppSelector(selectCurrentUser);
  const [group, setGroup] = useState<Group | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);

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
  const canEdit =
    group.memberRole === GroupMemberRole.OWNER ||
    group.memberRole === GroupMemberRole.ADMIN;

  return (
    <div className="mx-auto min-h-screen max-w-6xl px-4 py-4">
      <GroupHeader
        group={group}
        isOwner={currentUser?.id === group.ownerId}
        canRead={!!canRead}
        onPhotosChanged={
          canEdit ? (photos) => setGroup({ ...group, ...photos }) : undefined
        }
      />

      {/* On a phone the information comes before the posts. */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <aside className="lg:sticky lg:top-20 lg:order-last">
          <GroupInfo
            group={group}
            onEdit={canEdit ? () => setIsEditing(true) : undefined}
          />
        </aside>
        {canRead ? (
          <GroupPosts group={group} />
        ) : (
          <div className="flex items-center justify-center gap-3 py-8 text-text-primary">
            <Lock size={18} className="text-text-muted" />
            ეს ჯგუფი დახურულია
          </div>
        )}
      </div>

      {isEditing && (
        <GroupInfoForm
          group={group}
          onClose={() => setIsEditing(false)}
          onSaved={(info) => setGroup({ ...group, ...info })}
        />
      )}
    </div>
  );
}
