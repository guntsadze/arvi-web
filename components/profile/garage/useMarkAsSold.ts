import { useState } from "react";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { marketplaceService } from "@/services/marketplace.service";

/** Marks a listing as sold from the garage, after asking once more. */
export function useMarkAsSold(onSold: () => void) {
  const [isAsking, setIsAsking] = useState(false);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const ask = () => {
    setError(null);
    setIsAsking(true);
  };

  const confirm = async (listingId: string) => {
    setWorking(true);
    try {
      await marketplaceService.markAsSold(listingId);
      setIsAsking(false);
      onSold();
    } catch (err) {
      setError(getApiErrorMessage(err, "ვერ შესრულდა"));
    }
    setWorking(false);
  };

  const cancel = () => setIsAsking(false);

  return { isAsking, ask, confirm, cancel, working, error };
}
