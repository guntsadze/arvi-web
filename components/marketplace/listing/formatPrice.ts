import type { ListingSummary } from "@/types/listing.types";

/** A price of zero means that the seller wants to agree on it. */
export const formatPrice = ({
  price,
  currency,
}: Pick<ListingSummary, "price" | "currency">) =>
  price > 0 ? `${price.toLocaleString()} ${currency}` : "ფასი შეთანხმებით";
