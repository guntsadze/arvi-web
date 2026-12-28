import { Link2, MapPin } from "lucide-react";
import { websiteLink } from "@/lib/websiteLink";
import type { User } from "@/types/user";

interface ProfileFactsProps {
  user: User;
  followersCount: number;
}

/** The counts, and the city and the site of those who filled them in. */
export function ProfileFacts({ user, followersCount }: ProfileFactsProps) {
  const site = user.website ? websiteLink(user.website) : null;

  return (
    <div className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm text-text-secondary">
      <Count value={followersCount} name="გამომწერი" />
      <Count value={user.followingCount ?? 0} name="გამოწერილი" />
      <Count value={user.postsCount} name="პოსტი" />
      {user.location && (
        <span className="flex items-center gap-1">
          <MapPin size={15} />
          {user.location}
        </span>
      )}
      {site && (
        <a
          href={site.href}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="flex min-w-0 items-center gap-1 hover:text-text-primary hover:underline"
        >
          <Link2 size={15} className="shrink-0" />
          <span className="truncate">{site.name}</span>
        </a>
      )}
    </div>
  );
}

function Count({ value, name }: { value: number; name: string }) {
  return (
    <span>
      <span className="font-semibold text-text-primary">{value}</span> {name}
    </span>
  );
}
