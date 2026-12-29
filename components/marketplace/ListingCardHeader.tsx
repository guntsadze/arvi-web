import { HoverLink } from "@/components/ui/HoverLink";
import { formatDistanceToNowStrict } from "date-fns";
import { ka } from "date-fns/locale";
import { UserPhoto } from "@/components/user/UserPhoto";
import { usePresence } from "@/context/PresenceContext";
import { fullNameOf } from "@/lib/personName";
import type { ListingActivity } from "./ListingCard";

/** Who sells the car and since when. */
export function ListingCardHeader({ activity }: { activity: ListingActivity }) {
  const { user, type, createdAt } = activity;
  const { isUserOnline } = usePresence();
  const username = user.username || user.id;

  return (
    <HoverLink
      href={`/profile/${username}`}
      className="group relative z-10 flex w-fit max-w-full items-center gap-3"
    >
      <UserPhoto
        avatar={user.avatar}
        size="base"
        isSquare
        isOnline={isUserOnline(user.id)}
      />
      <span className="min-w-0">
        <span className="block truncate text-base font-semibold text-text-primary group-hover:underline">
          {fullNameOf({ ...user, username })}
        </span>
        <span
          className="block text-xs text-text-secondary"
          suppressHydrationWarning
        >
          {type === "LISTING_UPDATED" ? "განაახლა განცხადება" : "ყიდის"} ·{" "}
          {formatDistanceToNowStrict(new Date(createdAt), { locale: ka })}
        </span>
      </span>
    </HoverLink>
  );
}
