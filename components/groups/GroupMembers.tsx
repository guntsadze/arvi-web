import { useEffect, useState } from "react";
import { PeopleRow } from "@/components/user/PeopleRow";
import { groupsService } from "@/services/groups.service";
import type { GroupPerson } from "@/types/groups.types";

const MOST_PHOTOS = 10;

interface GroupMembersProps {
  groupId: string;
  count: number;
}

/** The newest members of a group. */
export function GroupMembers({ groupId, count }: GroupMembersProps) {
  const [people, setPeople] = useState<GroupPerson[]>([]);

  useEffect(() => {
    groupsService
      .getMembers(groupId, MOST_PHOTOS)
      .then((members) => setPeople(members.map(({ user }) => user)))
      .catch(console.error);
  }, [groupId]);

  return <PeopleRow label="წევრები" people={people} count={count} />;
}
