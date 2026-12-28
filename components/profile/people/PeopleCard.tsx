import { useEffect, useEffectEvent, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { SidePanel } from "@/components/ui/SidePanel";
import { PeopleRow } from "@/components/user/PeopleRow";
import type { ListedPerson } from "@/types/person.types";
import { PeopleList } from "./PeopleList";

const MOST_PHOTOS = 8;

export type LoadPeople = (
  page: number,
  limit: number,
) => Promise<{ data: ListedPerson[] }>;

interface PeopleCardProps {
  title: string;
  count: number;
  load: LoadPeople;
}

/** A few of the followers. The heading opens the whole list. */
export function PeopleCard({ title, count, load }: PeopleCardProps) {
  const [people, setPeople] = useState<ListedPerson[]>([]);
  const [isListOpen, setIsListOpen] = useState(false);

  const loadFirst = useEffectEvent(() => load(1, MOST_PHOTOS));
  useEffect(() => {
    loadFirst()
      .then(({ data }) => setPeople(data))
      .catch(console.error);
  }, []);

  if (count === 0) return null;

  return (
    <Card className="p-4">
      <button
        type="button"
        onClick={() => setIsListOpen(true)}
        className="group mb-2 flex w-full items-center gap-2 font-semibold text-text-primary"
      >
        {title}
        <span className="ml-auto text-sm font-normal text-text-secondary">
          {count}
        </span>
        <ChevronRight
          size={16}
          className="text-text-secondary transition-colors group-hover:text-text-primary"
        />
      </button>
      <PeopleRow label={title} people={people} count={count} />

      <AnimatePresence>
        {isListOpen && (
          <SidePanel title={title} onClose={() => setIsListOpen(false)}>
            <PeopleList load={load} />
          </SidePanel>
        )}
      </AnimatePresence>
    </Card>
  );
}
