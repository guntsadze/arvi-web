import Link from "next/link";
import { UserPhoto } from "@/components/user/UserPhoto";
import { usePresence } from "@/context/PresenceContext";
import { fullNameOf } from "@/lib/personName";
import { getProfileHref } from "@/lib/utils";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/userSlice";
import type { CarLover } from "@/types/people.types";
import { FollowButton } from "./FollowButton";

interface PersonHeadingProps {
  person: CarLover;
  onToggleFollow: () => Promise<void>;
}

/** Whose garage it is. */
export function PersonHeading({ person, onToggleFollow }: PersonHeadingProps) {
  const { isUserOnline } = usePresence();
  const isMe = useAppSelector(selectCurrentUser)?.id === person.id;
  const { location, followersCount, carCount } = person;
  const facts = [
    location,
    `${followersCount} გამომწერი`,
    carCount > 0 && `${carCount} მანქანა`,
  ];

  return (
    <div className="flex items-center justify-center gap-4">
      <Link
        href={getProfileHref(person.username)}
        className="group flex min-w-0 items-center gap-3"
      >
        <div className="h-14 w-14 shrink-0">
          <UserPhoto
            avatar={person.avatar}
            isOnline={isUserOnline(person.id)}
            size="fluid"
          />
        </div>
        <div className="min-w-0">
          <h2 className="truncate text-lg font-semibold text-text-primary group-hover:underline">
            {fullNameOf(person)}
          </h2>
          <p className="truncate text-sm text-text-secondary">
            {facts.filter(Boolean).join(" · ")}
          </p>
        </div>
      </Link>
      {!isMe && (
        <FollowButton
          key={person.id}
          isFollowing={person.isFollowing}
          onToggle={onToggleFollow}
        />
      )}
    </div>
  );
}
