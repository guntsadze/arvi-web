import Image from "next/image";
import { Users } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { CoverPhoto } from "@/components/ui/CoverPhoto";
import { PhotoButtons } from "@/components/ui/PhotoButtons";
import { groupsService } from "@/services/groups.service";
import {
  GroupPrivacy,
  PRIVACY_NAMES,
  type Group,
  type GroupPhotos,
} from "@/types/groups.types";
import { GroupMembers } from "./GroupMembers";
import { GroupMembershipButton } from "./GroupMembershipButton";

interface GroupHeaderProps {
  group: Group;
  isOwner: boolean;
  /** Without it the group is closed to the viewer, and so are its members. */
  canRead: boolean;
  /** Only for those who may change the photos. */
  onPhotosChanged?: (photos: GroupPhotos) => void;
}

export function GroupHeader({
  group,
  isOwner,
  canRead,
  onPhotosChanged,
}: GroupHeaderProps) {
  const membersCount = group._count?.members ?? group.membersCount;
  const canJoin = group.privacy === GroupPrivacy.PUBLIC;

  const changesOf = (
    type: "avatar" | "cover",
    onChanged: (photos: GroupPhotos) => void,
  ) => {
    const show = ({ avatar, coverPhoto }: GroupPhotos) =>
      onChanged({ avatar, coverPhoto });
    return {
      folder: "groups" as const,
      onUploaded: async (mediaId: string) =>
        show(await groupsService.setMedia(group.id, type, mediaId)),
      onRemove: async () =>
        show(await groupsService.deleteMedia(group.id, type)),
    };
  };

  return (
    <Card className="overflow-hidden">
      <div className="relative">
        <CoverPhoto
          photo={group.coverPhoto}
          sizes="(max-width: 1152px) 100vw, 1120px"
          className="h-40 md:h-64"
        />
        {onPhotosChanged && (
          <PhotoButtons
            name="ყდის"
            hasPhoto={!!group.coverPhoto}
            {...changesOf("cover", onPhotosChanged)}
            className="top-3 right-3"
          />
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 p-4">
        <div className="relative -mt-14 h-24 w-24 shrink-0 overflow-hidden rounded-md border-4 border-surface-1 bg-surface-2">
          <GroupPhoto photo={group.avatar} />
          {onPhotosChanged && (
            <PhotoButtons
              name="ჯგუფის ფოტოს"
              hasPhoto={!!group.avatar}
              {...changesOf("avatar", onPhotosChanged)}
              className="right-1 bottom-1"
            />
          )}
        </div>

        <div className="min-w-48 flex-1">
          <h1 className="text-2xl font-bold break-words text-text-primary">
            {group.name}
          </h1>
          <p className="text-sm text-text-secondary">
            {PRIVACY_NAMES[group.privacy]} · {membersCount} წევრი
          </p>
        </div>

        {canRead && <GroupMembers groupId={group.id} count={membersCount} />}
        {!isOwner && (group.isMember || canJoin) && (
          <GroupMembershipButton
            groupId={group.id}
            initialIsMember={group.isMember}
          />
        )}
      </div>
    </Card>
  );
}

function GroupPhoto({ photo }: { photo: Group["avatar"] }) {
  if (photo) {
    return (
      <Image
        src={photo.url}
        alt=""
        fill
        sizes="96px"
        className="object-cover"
      />
    );
  }
  return (
    <div className="flex h-full items-center justify-center text-text-secondary">
      <Users size={32} />
    </div>
  );
}
