import { useEffect, useState } from "react";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { marketplaceService } from "@/services/marketplace.service";
import type { ListingDetails } from "@/types/listing.types";

export type ListingAction = "sold" | "delete";

interface UseListingOptions {
  onChange?: (changes: Partial<ListingDetails>) => void;
  onRemoved: () => void;
}

/** One listing, and the two owner's actions that ask for confirmation first. */
export function useListing(id: string, options: UseListingOptions) {
  const { onChange, onRemoved } = options;
  const [listing, setListing] = useState<ListingDetails | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [asking, setAsking] = useState<ListingAction | null>(null);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCurrent = true;
    marketplaceService
      .getListingById(id)
      .then((loaded) => isCurrent && setListing(loaded))
      .catch(
        (err) =>
          isCurrent &&
          setLoadError(getApiErrorMessage(err, "განცხადება ვერ ჩაიტვირთა")),
      );
    return () => {
      isCurrent = false;
    };
  }, [id]);

  /** The server's answer lacks the car and the seller, so it is merged in. */
  const merge = (changes: Partial<ListingDetails>) => {
    setListing((current) => current && { ...current, ...changes });
    onChange?.(changes);
  };

  const ask = (action: ListingAction | null) => {
    setError(null);
    setAsking(action);
  };

  const confirm = async () => {
    setWorking(true);
    setError(null);
    try {
      if (asking === "sold") {
        await marketplaceService.markAsSold(id);
        merge({ status: "SOLD" });
        setAsking(null);
      } else {
        await marketplaceService.deleteListing(id);
        onRemoved();
      }
    } catch (err) {
      setError(getApiErrorMessage(err, "ვერ შესრულდა"));
    }
    setWorking(false);
  };

  return { listing, loadError, merge, asking, ask, confirm, working, error };
}
