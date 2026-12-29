import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { CoverPhoto } from "@/components/ui/CoverPhoto";
import { PhotoButtons } from "@/components/ui/PhotoButtons";
import { UserPhoto } from "@/components/user/UserPhoto";
import { usePresence } from "@/context/PresenceContext";
import { useToggleFollow } from "@/hooks/useToggleFollow";
import { cropPhoto } from "@/lib/cropPhoto";
import { fullNameOf } from "@/lib/personName";
import { usersService } from "@/services/user/user.service";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/userSlice";
import type { User } from "@/types/user";
import { ProfileActions } from "./ProfileActions";
import { ProfileFacts } from "./ProfileFacts";

export function ProfileHeader({ user }: { user: User }) {
  const router = useRouter();
  const viewer = useAppSelector(selectCurrentUser);
  const { isUserOnline } = usePresence();
  const follow = useToggleFollow(
    user.id,
    user.isFollowing,
    user.followersCount,
  );
  const isOwner = viewer?.id === user.id;

  const changesOf = (type: "avatar" | "cover") => ({
    folder: "profiles" as const,
    onUploaded: async (mediaId: string) => {
      await usersService.setMedia(user.id, type, mediaId);
      router.refresh();
    },
    onRemove: async () => {
      await usersService.deleteUserMedia(user.id, type);
      router.refresh();
    },
  });

  return (
    <Card className="overflow-hidden">
      <div className="relative">
        <CoverPhoto
          photo={user.cover ? { url: cropPhoto(user.cover, "2:1") } : null}
          sizes="(max-width: 1152px) 100vw, 1120px"
          isInSight
          className="h-36 md:h-56"
        />
        {isOwner && (
          <PhotoButtons
            name="ყდის"
            hasPhoto={!!user.cover}
            {...changesOf("cover")}
            className="top-3 right-3"
          />
        )}
      </div>

      <div className="flex flex-col items-center px-4 pb-5 text-center">
        <div className="relative -mt-14 rounded-full border-4 border-surface-1">
          <UserPhoto
            avatar={user.avatar}
            size="xl"
            isOnline={!isOwner && isUserOnline(user.id)}
          />
          {isOwner && (
            <PhotoButtons
              name="ფოტოს"
              hasPhoto={!!user.avatar}
              {...changesOf("avatar")}
              className="bottom-0 left-1/2 -translate-x-1/2"
            />
          )}
        </div>

        <h1 className="mt-2 flex items-center gap-1.5 text-2xl font-bold text-text-primary">
          {fullNameOf(user)}
          {user.isVerified && (
            <ShieldCheck
              size={18}
              className="shrink-0 text-info"
              aria-label="ვერიფიცირებული"
            />
          )}
        </h1>
        {user.username && (
          <p className="text-sm text-text-secondary">@{user.username}</p>
        )}
        {user.bio && (
          <p className="mt-3 max-w-xl whitespace-pre-line break-words text-text-primary">
            {user.bio}
          </p>
        )}
        <ProfileFacts user={user} followersCount={follow.followersCount} />
        {viewer && !isOwner && (
          <ProfileActions
            userId={user.id}
            isFollowing={follow.isFollowing}
            isChanging={follow.isLoading}
            onToggleFollow={() => void follow.toggleFollow()}
          />
        )}
      </div>
    </Card>
  );
}
