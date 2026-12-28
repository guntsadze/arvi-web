import type { Person } from "@/types/person.types";

export interface Activity {
  id: string;
  type: string;
  createdAt: string;
  targetUser?: Person | null;
}

export interface NewsItem {
  activity: Activity;
  /** Who was followed, one after another. Empty for any other news. */
  followed: Person[];
}

/** Puts follows that come one after another into one item. */
export function groupFollows(activities: Activity[]): NewsItem[] {
  const news: NewsItem[] = [];

  for (const activity of activities) {
    if (activity.type !== "FOLLOW") {
      news.push({ activity, followed: [] });
      continue;
    }
    const person = activity.targetUser;
    // The account may be gone since.
    if (!person) continue;

    const previous = news.at(-1);
    if (!previous?.followed.length) {
      news.push({ activity, followed: [person] });
    } else if (previous.followed.every(({ id }) => id !== person.id)) {
      previous.followed.push(person);
    }
  }
  return news;
}
