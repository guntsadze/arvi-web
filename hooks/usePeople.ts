import { useEffect, useEffectEvent, useRef, useState } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { socialService } from "@/services/social/social.service";
import { usersService } from "@/services/user/user.service";
import type { CarLover } from "@/types/people.types";

const PAGE_SIZE = 40;

/** Everyone, those with the most followers first, a page at a time. */
export function usePeople() {
  // Null until the first page has come.
  const [people, setPeople] = useState<CarLover[] | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const progress = useRef({ nextPage: 1, isBusy: false });

  const loadMore = async () => {
    const { nextPage, isBusy } = progress.current;
    if (isBusy) return;
    progress.current.isBusy = true;
    setError(null);
    try {
      const { data, meta } = await usersService.getPeople({
        page: nextPage,
        limit: PAGE_SIZE,
      });
      progress.current.nextPage = nextPage + 1;
      setPeople((known) => withoutRepeats([...(known ?? []), ...data]));
      setHasMore(nextPage < meta.totalPages);
    } catch (err) {
      setError(getApiErrorMessage(err, "ავტომოყვარულები ვერ ჩაიტვირთა"));
    }
    progress.current.isBusy = false;
  };

  const loadFirst = useEffectEvent(loadMore);
  useEffect(() => {
    void loadFirst();
  }, []);

  const toggleFollow = async (person: CarLover) => {
    const replace = (changed: CarLover) =>
      setPeople(
        (known) =>
          known?.map((one) => (one.id === changed.id ? changed : one)) ?? null,
      );

    const { isFollowing, followersCount } = person;
    replace({
      ...person,
      isFollowing: !isFollowing,
      followersCount: followersCount + (isFollowing ? -1 : 1),
    });
    try {
      await socialService.toggleFollow(person.id);
    } catch (err) {
      replace(person);
      toast.error(getApiErrorMessage(err, "გამოწერა ვერ მოხერხდა"));
    }
  };

  return { people, hasMore, error, loadMore, toggleFollow };
}

/** Someone may come again when the order changes between two pages. */
const withoutRepeats = (people: CarLover[]) => [
  ...new Map(people.map((person) => [person.id, person])).values(),
];
