import { useRef } from "react";
import { Loader2 } from "lucide-react";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import type { ListedPerson } from "@/types/person.types";
import type { LoadPeople } from "./PeopleCard";
import { PersonRow } from "./PersonRow";

const PAGE_SIZE = 20;

/** The whole list, loaded as it scrolls. */
export function PeopleList({ load }: { load: LoadPeople }) {
  const list = useRef<HTMLUListElement>(null);
  const {
    data: people,
    loading,
    error,
  } = useInfiniteScroll<ListedPerson>(
    (page) => load(page, PAGE_SIZE),
    [],
    list,
  );

  return (
    <ul ref={list} className="min-h-0 flex-1 space-y-1 overflow-y-auto">
      {people.map((person) => (
        <PersonRow key={person.id} person={person} />
      ))}
      {loading && (
        <li className="flex justify-center py-6">
          <Loader2 className="animate-spin" aria-label="იტვირთება" />
        </li>
      )}
      {error && (
        <li className="py-6 text-center text-sm text-error">{error}</li>
      )}
    </ul>
  );
}
