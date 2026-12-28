"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { PeopleSkeleton } from "@/components/loaders/PeopleSkeleton";
import { LoadFailed } from "@/components/marketplace/search/LoadFailed";
import { usePeople } from "@/hooks/usePeople";
import { PeopleRoom } from "./PeopleRoom";
import { PeopleStrip } from "./PeopleStrip";
import { PersonGarage } from "./PersonGarage";
import { PersonHeading } from "./PersonHeading";

/** One person with their whole garage, and everyone else in a row under it. */
export function PeopleGarages() {
  const { people, hasMore, error, loadMore, toggleFollow } = usePeople();
  const page = usePathname();
  const chosenId = useSearchParams().get("person");

  if (error && !people)
    return <LoadFailed message={error} onRetry={loadMore} />;
  if (!people) return <PeopleSkeleton />;

  // Until someone is chosen, open on a garage that has something to show.
  const person =
    people.find(({ id }) => id === chosenId) ??
    people.find(({ carCount }) => carCount > 0) ??
    people[0];
  if (!person) return null;

  // In the address, so that coming back from a car leads to the same garage.
  const choose = (id: string) =>
    window.history.replaceState(null, "", `${page}?person=${id}`);

  return (
    <PeopleRoom
      heading={
        <PersonHeading
          person={person}
          onToggleFollow={() => toggleFollow(person)}
        />
      }
      garage={<PersonGarage personId={person.id} />}
      strip={
        <PeopleStrip
          people={people}
          chosenId={person.id}
          onChoose={choose}
          hasMore={hasMore}
          onNeedMore={loadMore}
        />
      }
    />
  );
}
