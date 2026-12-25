import { UserGarages } from "@/components/profile/garage/UserGarages";
import { ProfileTabs } from "@/components/profile/ProfileTabs";
import type { User } from "@/types/user";

interface ProfileContentProps {
  user: User;
  isOwner: boolean;
}

/** A profile page: the garages first, then posts and followers in tabs. */
export default function ProfileContent({ user, isOwner }: ProfileContentProps) {
  return (
    <div className="mx-auto max-w-3xl space-y-10 px-4 py-10">
      <UserGarages
        userId={user.id}
        initialGarages={user.garages ?? []}
        isOwner={isOwner}
      />
      <ProfileTabs
        userId={user.id}
        followersCount={user.followersCount}
        followingCount={user.followingCount}
      />
    </div>
  );
}
