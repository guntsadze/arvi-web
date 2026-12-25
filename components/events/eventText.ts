import { endOfWeek, format, isSameDay } from "date-fns";
import { ka } from "date-fns/locale";
import { EVENT_TYPES } from "@/constants/eventOptions";
import type { CarEvent } from "@/types/event.types";

const show = (date: string, pattern: string) =>
  format(new Date(date), pattern, { locale: ka });

export const dayOf = (event: CarEvent) => show(event.startDate, "d");
export const monthOf = (event: CarEvent) => show(event.startDate, "LLL");
export const timeOf = (event: CarEvent) => show(event.startDate, "HH:mm");

/** "შაბათი, 9 იანვარი, 19:00 – 23:00", with the end's day when it differs. */
export function whenText({ startDate, endDate }: CarEvent) {
  const start = show(startDate, "EEEE, d MMMM, HH:mm");
  if (!endDate) return start;
  const sameDay = isSameDay(new Date(startDate), new Date(endDate));
  return `${start} – ${show(endDate, sameDay ? "HH:mm" : "d MMMM, HH:mm")}`;
}

export const typeText = (event: CarEvent) =>
  EVENT_TYPES.find(({ value }) => value === event.type)?.label;

/** "მიდის 9 / 15" when the places are limited. */
export const goingText = ({ attendeesCount, maxAttendees }: CarEvent) =>
  `მიდის ${attendeesCount}${maxAttendees ? ` / ${maxAttendees}` : ""}`;

export const isFull = ({ attendeesCount, maxAttendees }: CarEvent) =>
  maxAttendees !== null && attendeesCount >= maxAttendees;

/** The schedule's two parts. An empty one is left out. */
export function groupByWeek(events: CarEvent[]) {
  const weekEnd = endOfWeek(new Date(), { weekStartsOn: 1 });
  const isThisWeek = (event: CarEvent) => new Date(event.startDate) <= weekEnd;
  return [
    { title: "ამ კვირაში", events: events.filter(isThisWeek) },
    { title: "მოგვიანებით", events: events.filter((e) => !isThisWeek(e)) },
  ].filter((group) => group.events.length > 0);
}
