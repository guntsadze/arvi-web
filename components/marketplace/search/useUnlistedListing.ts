import { useEffect, useState } from "react";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { marketplaceService } from "@/services/marketplace.service";
import type { ListingSummary } from "@/types/listing.types";

/**
 * The listing of the address when the loaded list doesn't have it: it is
 * further down, or the filters leave it out. Pass no id when it isn't needed.
 */
export function useUnlistedListing(id: string | null) {
  const [listing, setListing] = useState<ListingSummary | null>(null);
  const [failure, setFailure] = useState({ id: "", message: "" });

  useEffect(() => {
    if (!id) return;
    let isCurrent = true;
    marketplaceService
      .getListingById(id)
      .then((loaded) => isCurrent && setListing(loaded))
      .catch(
        (err) =>
          isCurrent &&
          setFailure({
            id,
            message: getApiErrorMessage(err, "განცხადება ვერ ჩაიტვირთა"),
          }),
      );
    return () => {
      isCurrent = false;
    };
  }, [id]);

  return { listing, error: failure.id === id ? failure.message : null };
}
