import { useState } from "react";
import { Calendar, Users } from "lucide-react";
import { ThemeSwitch } from "@/components/ui/ThemeSwitch";
import { eventsService } from "@/services/events.service";
import { groupsService } from "@/services/groups.service";
import type { CarEvent } from "@/types/event.types";
import type { Group } from "@/types/groups.types";
import { FoldedLists, type ListName } from "./FoldedLists";
import { MarketFilter } from "./MarketFilter";
import { MarketList } from "./MarketList";
import { PeopleAndCars } from "./PeopleAndCars";
import { SideList } from "./SideList";
import { EventLink, GroupLink } from "./SideLinks";

const PAGE_SIZE = 15;
const ALL_EVENTS = { scope: "", type: "", location: "" };

interface SideMenuProps {
  /** In the market the lists are folded and the filter takes their place. */
  isMarket?: boolean;
}

/** What is new on the site: three lists, then people and cars. */
export function SideMenu({ isMarket = false }: SideMenuProps) {
  const [unfolded, setUnfolded] = useState<ListName | null>(null);
  const [wasMarket, setWasMarket] = useState(isMarket);
  // Every visit to the market starts with the lists folded.
  if (wasMarket !== isMarket) {
    setWasMarket(isMarket);
    setUnfolded(null);
  }
  const placeOf = (list: ListName) => ({
    isHidden: isMarket && list !== unfolded,
    isAboveFilter: isMarket,
  });

  return (
    <>
      <div className="thin-scrollbar flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto px-2 pt-2">
        {isMarket && <FoldedLists unfolded={unfolded} onChange={setUnfolded} />}
        <SideList<CarEvent>
          icon={Calendar}
          title="ივენთები"
          href="/events"
          {...placeOf("events")}
          emptyText="ივენთი ჯერ არ არის"
          fetchPage={(page) => eventsService.list(page, ALL_EVENTS, PAGE_SIZE)}
          renderItem={(event) => <EventLink event={event} />}
        />
        <MarketList pageSize={PAGE_SIZE} {...placeOf("market")} />
        <SideList<Group>
          icon={Users}
          title="ჯგუფები"
          href="/groups"
          {...placeOf("groups")}
          emptyText="ჯგუფი ჯერ არ არის"
          fetchPage={(page) => groupsService.getGroups(page, PAGE_SIZE)}
          renderItem={(group) => <GroupLink group={group} />}
        />
        {isMarket && <MarketFilter />}
      </div>

      <PeopleAndCars />

      <div className="flex shrink-0 items-center justify-between gap-2 px-4 pt-2 pb-3">
        <span className="text-xs whitespace-nowrap text-text-secondary">
          ARVI powered by guntsadze © 2026
        </span>
        <ThemeSwitch />
      </div>
    </>
  );
}
