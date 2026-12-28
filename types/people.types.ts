import type { Person } from "./person.types";

/** Someone on the people page, as GET /users/people returns them. */
export interface CarLover extends Person {
  location: string | null;
  /** Public ones only. */
  carCount: number;
  followersCount: number;
  isFollowing: boolean;
}

export interface PeoplePage {
  data: CarLover[];
  meta: { total: number; totalPages: number };
}
