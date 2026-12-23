import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getErrorMessage } from "@/lib/error-handler";
import { marketplaceService } from "@/services/marketplace.service";

export type ListingAction = "sold" | "delete";

/** One listing, and the two owner's actions that ask for confirmation first. */
export function useListing(id: string) {
  const router = useRouter();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- the details endpoint has no type yet
  const [listing, setListing] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [asking, setAsking] = useState<ListingAction | null>(null);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    marketplaceService
      .getListingById(id)
      .then(setListing)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  /** The server's answer lacks the car and the seller, so it is merged in. */
  const merge = (changes: object) =>
    setListing((current: object) => ({ ...current, ...changes }));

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
        router.push("/marketplace");
      }
    } catch (err) {
      setError(getErrorMessage(err));
    }
    setWorking(false);
  };

  return { listing, loading, merge, asking, ask, confirm, working, error };
}
