import { HoverLink } from "@/components/ui/HoverLink";
import { Button } from "@/components/ui/Button";
import { UserPhoto } from "@/components/user/UserPhoto";
import { usePresence } from "@/context/PresenceContext";
import { useToggleFollow } from "@/hooks/useToggleFollow";
import { fullNameOf } from "@/lib/personName";
import { getProfileHref } from "@/lib/utils";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/userSlice";
import type { ListedPerson } from "@/types/person.types";

/** One person of the list, who can be followed right there. */
export function PersonRow({ person }: { person: ListedPerson }) {
  const viewer = useAppSelector(selectCurrentUser);
  const { isUserOnline } = usePresence();
  const follow = useToggleFollow(person.id, person.isFollowing);

  return (
    <li className="rise-in flex items-center gap-3 py-1.5">
      <HoverLink
        href={getProfileHref(person.username)}
        className="flex min-w-0 flex-1 items-center gap-3 font-medium text-text-primary hover:underline"
      >
        <UserPhoto
          avatar={person.avatar}
          size="row"
          isOnline={isUserOnline(person.id)}
        />
        <span className="truncate">{fullNameOf(person)}</span>
      </HoverLink>
      {viewer && viewer.id !== person.id && (
        <Button
          size="sm"
          variant={follow.isFollowing ? "secondary" : "primary"}
          aria-pressed={follow.isFollowing}
          isLoading={follow.isLoading}
          onClick={() => void follow.toggleFollow()}
        >
          {follow.isFollowing ? "გამოწერილია" : "გამოწერა"}
        </Button>
      )}
    </li>
  );
}
