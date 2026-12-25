import type { AttachedMedia } from "@/services/media.service";

export type EventType =
  "MEET" | "CAR_SHOW" | "RACE" | "CRUISE" | "WORKSHOP" | "OTHER";

export type AttendanceStatus = "GOING" | "INTERESTED" | "NOT_GOING";

export interface EventPerson {
  id: string;
  username: string | null;
  firstName: string | null;
  lastName: string | null;
  avatar: { url: string } | null;
}

/** What changes when someone answers. */
export interface EventAnswer {
  myStatus: AttendanceStatus | null;
  attendeesCount: number;
  interestedCount: number;
}

export interface CarEvent extends EventAnswer {
  id: string;
  creatorId: string;
  title: string;
  description: string;
  type: EventType;
  location: string;
  address: string | null;
  startDate: string;
  endDate: string | null;
  maxAttendees: number | null;
  creator: EventPerson;
  media: AttachedMedia[];
}

/** An empty string means "any". */
export type EventFilters = Record<"scope" | "type" | "location", string>;

/** The form holds text; dates are as a datetime-local input wants them. */
export interface EventFormValues {
  title: string;
  type: EventType;
  location: string;
  address: string;
  startDate: string;
  endDate: string;
  maxAttendees: string;
  description: string;
}

/** What the API takes to add or change an event. */
export interface EventInput extends Omit<
  CarEvent,
  "id" | "creatorId" | "creator" | "media" | keyof EventAnswer
> {
  mediaIds: string[];
}
