import { usersService } from "@/services/user/user.service";
import type { User } from "@/types/user";
import { GroupsCard } from "./GroupsCard";
import { PeopleCard } from "./PeopleCard";

/** Beside the news: who is around this person. Takes no room when nobody is. */
export function ProfilePeople({ user }: { user: User }) {
  return (
    <aside className="space-y-4 empty:hidden lg:order-last lg:w-80 lg:shrink-0">
      <PeopleCard
        title="გამომწერები"
        count={user.followersCount}
        load={(page, limit) =>
          usersService.getFollowers(user.id, { page, limit })
        }
      />
      <PeopleCard
        title="გამოწერილი"
        count={user.followingCount ?? 0}
        load={(page, limit) =>
          usersService.getFollowing(user.id, { page, limit })
        }
      />
      <GroupsCard userId={user.id} />
    </aside>
  );
}
