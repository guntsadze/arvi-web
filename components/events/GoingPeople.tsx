import { useEffect, useState } from "react";
import { UserAvatarItem } from "@/components/ui/UserAvatarItem";
import { eventsService } from "@/services/events.service";
import type { CarEvent, EventPerson } from "@/types/event.types";
import { goingText } from "./eventText";

/** Who is going. Asked again when the number changes. */
export function GoingPeople({ event }: { event: CarEvent }) {
  const { id, attendeesCount, interestedCount } = event;
  const [people, setPeople] = useState<EventPerson[]>([]);

  useEffect(() => {
    let isCurrent = true;
    eventsService
      .getGoing(id)
      .then((going) => isCurrent && setPeople(going))
      // The number is still there, only the faces are missing.
      .catch(console.error);
    return () => {
      isCurrent = false;
    };
  }, [id, attendeesCount]);

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold">
        {goingText(event)}
        {interestedCount > 0 && ` · აინტერესებს ${interestedCount}`}
      </p>
      {people.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {people.map((person) => (
            <UserAvatarItem
              key={person.id}
              user={person}
              size="sm"
              showName={false}
            />
          ))}
        </div>
      )}
    </div>
  );
}
