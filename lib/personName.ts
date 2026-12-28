interface Person {
  firstName?: string | null;
  lastName?: string | null;
  username: string | null;
}

/** First and last name, or the username when neither is filled in. */
export const fullNameOf = ({ firstName, lastName, username }: Person) =>
  [firstName, lastName].filter(Boolean).join(" ") || (username ?? "");

/** For tight places: the first name alone when there is one. */
export const shortNameOf = (person: Person) =>
  person.firstName || fullNameOf(person);
