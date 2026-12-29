import { HoverLink } from "@/components/ui/HoverLink";
import { UserPhoto } from "@/components/user/UserPhoto";
import { usePresence } from "@/context/PresenceContext";
import { fullNameOf } from "@/lib/personName";
import { getProfileHref } from "@/lib/utils";
import type { Person } from "@/types/person.types";

interface PeopleRowProps {
  label: string;
  people: Person[];
  /** Everyone, also those without a photo here. */
  count: number;
}

/** People as a row of overlapping round photos, and how many more there are. */
export function PeopleRow({ label, people, count }: PeopleRowProps) {
  const { isUserOnline } = usePresence();
  const others = count - people.length;

  return (
    // The height is kept while the photos load.
    <ul aria-label={label} className="flex h-10 items-center pl-1.5">
      {people.map((person) => (
        <li key={person.id} className="-ml-1.5">
          <HoverLink
            href={getProfileHref(person.username)}
            title={fullNameOf(person)}
            aria-label={fullNameOf(person)}
            className="relative block rounded-full ring-2 ring-surface-1 transition-transform hover:z-10 hover:-translate-y-0.5"
          >
            <UserPhoto
              avatar={person.avatar}
              size="base"
              isOnline={isUserOnline(person.id)}
            />
          </HoverLink>
        </li>
      ))}
      {people.length > 0 && others > 0 && (
        <li className="-ml-1.5 flex h-9 min-w-9 items-center justify-center rounded-full bg-surface-2 px-1.5 text-2xs font-semibold text-text-primary ring-2 ring-surface-1">
          +{others}
        </li>
      )}
    </ul>
  );
}
