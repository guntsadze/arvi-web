/** What a photo and a name need to know about someone. */
export interface Person {
  id: string;
  firstName?: string | null;
  lastName?: string | null;
  username: string;
  /** The API sends either the address itself or the media row. */
  avatar?: string | { url: string } | null;
}

/** Someone in a list of followers. */
export interface ListedPerson extends Person {
  isFollowing?: boolean;
}
