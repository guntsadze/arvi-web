"use client";

import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { UserGarages } from "@/components/profile/garage/UserGarages";
import { ProfileNews } from "@/components/profile/news/ProfileNews";
import { ProfilePeople } from "@/components/profile/people/ProfilePeople";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/userSlice";
import type { User } from "@/types/user";

/** Who the person is, then the garages, then the news with the people beside it. */
export default function ProfilePage({ user }: { user: User }) {
  const isOwner = useAppSelector(selectCurrentUser)?.id === user.id;

  return (
    <div className="mx-auto min-h-screen max-w-6xl space-y-10 px-4 pt-4 pb-10">
      {/* A key, so another person's page starts with their own counts. */}
      <ProfileHeader key={user.id} user={user} />
      <UserGarages
        userId={user.id}
        initialGarages={user.garages ?? []}
        isOwner={isOwner}
      />
      <div key={user.id} className="flex flex-col gap-6 lg:flex-row">
        <ProfilePeople user={user} />
        <ProfileNews userId={user.id} />
      </div>
    </div>
  );
}
