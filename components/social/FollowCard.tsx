import { HoverLink } from "@/components/ui/HoverLink";
import { formatDistanceToNowStrict } from "date-fns";
import { ka } from "date-fns/locale";
import { UserPhoto } from "@/components/user/UserPhoto";
import { usePresence } from "@/context/PresenceContext";
import { fullNameOf } from "@/lib/personName";
import type { PostUser } from "@/types/post.types";
import { Card } from "../ui/Card";

interface FollowCardProps {
  activity: {
    createdAt: string;
    user: PostUser;
    targetUser?: PostUser | null;
  };
}

/** One line in the feed: who followed whom. */
export function FollowCard({ activity }: FollowCardProps) {
  const { user, targetUser, createdAt } = activity;
  const { isUserOnline } = usePresence();
  if (!targetUser) return null;

  return (
    <Card className="flex items-center gap-3 px-4 py-3 text-base">
      <div className="flex shrink-0 gap-1.5">
        {[user, targetUser].map((person) => (
          <UserPhoto
            key={person.id}
            avatar={person.avatar}
            size="sm"
            isSquare
            isOnline={isUserOnline(person.id)}
          />
        ))}
      </div>
      <p className="min-w-0 flex-1 break-words text-text-secondary">
        <PersonLink person={user} /> გამოიწერა{" "}
        <PersonLink person={targetUser} />
      </p>
      <time
        className="shrink-0 text-xs text-text-secondary"
        suppressHydrationWarning
      >
        {formatDistanceToNowStrict(new Date(createdAt), { locale: ka })}
      </time>
    </Card>
  );
}

function PersonLink({ person }: { person: PostUser }) {
  return (
    <HoverLink
      href={`/profile/${person.username}`}
      className="font-semibold text-text-primary hover:underline"
    >
      {fullNameOf(person)}
    </HoverLink>
  );
}
