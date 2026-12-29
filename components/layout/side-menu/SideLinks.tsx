import type { ComponentProps } from "react";
import { HoverLink } from "@/components/ui/HoverLink";
import { Users } from "lucide-react";
import { dayOf, monthOf, timeOf } from "@/components/events/eventText";
import type { CarEvent } from "@/types/event.types";
import type { Group } from "@/types/groups.types";
import { SidePhoto } from "./SidePhoto";
import { SideRow } from "./SideRow";

export const EventLink = ({ event }: { event: CarEvent }) => (
  <SideLink
    href={`/events?event=${event.id}`}
    picture={
      <span className="flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-md bg-surface-2">
        <span className="text-base leading-none font-semibold text-text-primary">
          {dayOf(event)}
        </span>
        <span className="mt-0.5 text-2xs leading-none text-text-secondary">
          {monthOf(event)}
        </span>
      </span>
    }
    title={event.title}
    details={[timeOf(event), event.location]}
  />
);

export const GroupLink = ({ group }: { group: Group }) => (
  <SideLink
    href={`/groups/${group.slug}`}
    picture={<SidePhoto url={group.avatar} icon={Users} />}
    title={group.name}
    details={[`${group.membersCount} წევრი`]}
  />
);

interface SideLinkProps extends ComponentProps<typeof SideRow> {
  href: string;
}

const SideLink = ({ href, ...row }: SideLinkProps) => (
  <HoverLink href={href} className="group block">
    <SideRow {...row} />
  </HoverLink>
);
