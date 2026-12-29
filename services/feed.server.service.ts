import { headers } from "next/headers";
import { serverGet } from "@/lib/server-client";
import type { FeedActivity } from "@/types/activity.types";
import { FEED_PAGE_SIZE } from "@/constants/feed";

/** The API may be asleep. After this long the browser asks by itself. */
const PATIENCE_MS = 8000;

/**
 * The first posts, for a page that is being opened or reloaded. Empty when the
 * visitor comes from another page of the site, where the browser loads them
 * itself, and when the API doesn't answer.
 */
export async function getFirstPosts(): Promise<FeedActivity[]> {
  const isFromSite = (await headers()).get("sec-fetch-dest") === "empty";
  if (isFromSite) return [];

  try {
    const { data } = await serverGet<{ data: FeedActivity[] }>(
      `/activity/feed?page=1&limit=${FEED_PAGE_SIZE}`,
      AbortSignal.timeout(PATIENCE_MS),
    );
    return data;
  } catch {
    return [];
  }
}
