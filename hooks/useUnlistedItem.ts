import { useEffect, useEffectEvent, useState } from "react";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";

/**
 * The item of the address when the loaded list doesn't have it: it is further
 * down, or the filters leave it out. Pass no id when it isn't needed.
 */
export function useUnlistedItem<T>(
  id: string | null,
  load: (id: string) => Promise<T>,
  failMessage: string,
) {
  const [item, setItem] = useState<T | null>(null);
  const [failure, setFailure] = useState({ id: "", message: "" });

  const start = useEffectEvent((wantedId: string) => load(wantedId));
  const fail = useEffectEvent((failedId: string, err: unknown) =>
    setFailure({ id: failedId, message: getApiErrorMessage(err, failMessage) }),
  );

  useEffect(() => {
    if (!id) return;
    let isCurrent = true;
    start(id)
      .then((loaded) => isCurrent && setItem(loaded))
      .catch((err) => isCurrent && fail(id, err));
    return () => {
      isCurrent = false;
    };
  }, [id]);

  return { item, error: failure.id === id ? failure.message : null };
}
