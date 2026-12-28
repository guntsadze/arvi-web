import { useEffect, useEffectEvent, useRef } from "react";
import { UserPhoto } from "@/components/user/UserPhoto";
import { usePresence } from "@/context/PresenceContext";
import { useDragScroll } from "@/hooks/useDragScroll";
import { fullNameOf, shortNameOf } from "@/lib/personName";
import { cn } from "@/lib/utils";
import type { CarLover } from "@/types/people.types";

interface PeopleStripProps {
  people: CarLover[];
  chosenId: string;
  onChoose: (id: string) => void;
  hasMore: boolean;
  /** The end of the row is near. */
  onNeedMore: () => void;
}

/** Everyone in one row that moves sideways. A click opens their garage. */
export function PeopleStrip(props: PeopleStripProps) {
  const { people, chosenId, onChoose, hasMore, onNeedMore } = props;
  const { isUserOnline } = usePresence();
  const row = useRef<HTMLDivElement>(null);
  const end = useRef<HTMLLIElement>(null);
  useDragScroll(row);

  const needMore = useEffectEvent(onNeedMore);
  // Watches anew after each page: the end may still be in sight.
  useEffect(() => {
    if (!end.current) return;
    const watcher = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && needMore(),
      { root: row.current, rootMargin: "0px 400px" },
    );
    watcher.observe(end.current);
    return () => watcher.disconnect();
  }, [people.length, hasMore]);

  return (
    <div
      ref={row}
      className="scrollbar-hide relative cursor-grab overflow-x-auto select-none active:cursor-grabbing"
    >
      <ul className="mx-auto flex w-max gap-2 px-4 py-2">
        {people.map((person) => {
          const isChosen = person.id === chosenId;
          return (
            <li key={person.id}>
              <button
                type="button"
                aria-label={fullNameOf(person)}
                aria-pressed={isChosen}
                onClick={(event) => {
                  event.currentTarget.scrollIntoView({
                    behavior: "smooth",
                    block: "nearest",
                    inline: "center",
                  });
                  onChoose(person.id);
                }}
                className="group w-19 cursor-pointer text-center text-xs"
              >
                <span
                  className={cn(
                    "mx-auto block h-14 w-14 rounded-full ring-highlight transition-opacity",
                    isChosen
                      ? "ring-3"
                      : "opacity-70 group-hover:opacity-100 group-focus-visible:opacity-100",
                  )}
                >
                  <UserPhoto
                    avatar={person.avatar}
                    isOnline={isUserOnline(person.id)}
                    size="fluid"
                  />
                </span>
                <span
                  className={cn(
                    "mt-2 block truncate",
                    isChosen
                      ? "font-semibold text-text-primary"
                      : "text-text-secondary group-hover:text-text-primary",
                  )}
                >
                  {shortNameOf(person)}
                </span>
              </button>
            </li>
          );
        })}
        {hasMore && <li ref={end} aria-hidden className="w-px" />}
      </ul>
    </div>
  );
}
