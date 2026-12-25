import type { ListingSummary } from "@/types/listing.types";

const SIGNS: Record<string, string> = { GEL: "₾", USD: "$", EUR: "€" };

/** A price of zero means that the seller wants to agree on it. */
export const formatPrice = ({
  price,
  currency,
}: Pick<ListingSummary, "price" | "currency">) =>
  price > 0
    ? `${price.toLocaleString()} ${SIGNS[currency] ?? currency}`
    : "ფასი შეთანხმებით";
