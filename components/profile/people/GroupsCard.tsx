import { useEffect, useState } from "react";
import { HoverLink } from "@/components/ui/HoverLink";
import { Card } from "@/components/ui/Card";
import { CoverPhoto } from "@/components/ui/CoverPhoto";
import { groupsService } from "@/services/groups.service";
import type { ListedGroup } from "@/types/groups.types";

/** The public groups a person is in. */
export function GroupsCard({ userId }: { userId: string }) {
  const [groups, setGroups] = useState<ListedGroup[]>([]);

  useEffect(() => {
    groupsService.getGroupsOf(userId).then(setGroups).catch(console.error);
  }, [userId]);

  if (groups.length === 0) return null;

  return (
    <Card className="p-4">
      <h2 className="mb-3 font-semibold text-text-primary">ჯგუფები</h2>
      <ul className="space-y-3">
        {groups.map(({ id, slug, name, membersCount, avatar, coverPhoto }) => (
          <li key={id}>
            <HoverLink
              href={`/groups/${slug}`}
              className="group flex items-center gap-3"
            >
              <CoverPhoto
                photo={avatar ?? coverPhoto}
                sizes="64px"
                className="h-11 w-16 shrink-0 overflow-hidden rounded-md"
              />
              <span className="min-w-0">
                <span className="block truncate font-medium text-text-primary group-hover:underline">
                  {name}
                </span>
                <span className="text-sm text-text-secondary">
                  {membersCount} წევრი
                </span>
              </span>
            </HoverLink>
          </li>
        ))}
      </ul>
    </Card>
  );
}
