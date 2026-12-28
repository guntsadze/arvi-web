import Link from "next/link";
import { UserPhoto } from "@/components/user/UserPhoto";
import { usePresence } from "@/context/PresenceContext";
import type { ListingDetails } from "@/types/listing.types";

/** Who sells the car, with a link to their profile. */
export function ListingSeller({ user }: Pick<ListingDetails, "user">) {
  const { isUserOnline } = usePresence();
  const name = [user.firstName, user.lastName].filter(Boolean).join(" ");

  return (
    <Link
      href={`/profile/${user.username ?? user.id}`}
      className="group flex items-center gap-3"
    >
      <UserPhoto avatar={user.avatar} isOnline={isUserOnline(user.id)} />
      <span className="min-w-0">
        <span className="block truncate text-sm font-medium group-hover:underline">
          {name || user.username}
        </span>
        {name && (
          <span className="block truncate text-xs text-text-secondary">
            @{user.username}
          </span>
        )}
      </span>
    </Link>
  );
}
