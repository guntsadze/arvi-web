import { Fragment } from "react";
import { HoverLink } from "@/components/ui/HoverLink";
import { formatDistanceToNowStrict } from "date-fns";
import { ka } from "date-fns/locale";
import { fullNameOf } from "@/lib/personName";
import { getProfileHref } from "@/lib/utils";
import type { Person } from "@/types/person.types";

const MOST_NAMES = 3;

interface FollowLineProps {
  people: Person[];
  createdAt: string;
}

/** Whom the person followed, as one quiet line between the cards. */
export function FollowLine({ people, createdAt }: FollowLineProps) {
  const others = people.length - MOST_NAMES;

  return (
    <p className="px-4 py-1 text-sm break-words text-text-secondary">
      გამოიწერა{" "}
      {people.slice(0, MOST_NAMES).map((person, index) => (
        <Fragment key={person.id}>
          {index > 0 && ", "}
          <HoverLink
            href={getProfileHref(person.username)}
            className="font-medium text-text-primary hover:underline"
          >
            {fullNameOf(person)}
          </HoverLink>
        </Fragment>
      ))}
      {others > 0 && ` და კიდევ ${others}`}
      {" · "}
      <time>
        {formatDistanceToNowStrict(new Date(createdAt), { locale: ka })}
      </time>
    </p>
  );
}
