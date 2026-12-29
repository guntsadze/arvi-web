import type { ListingSummary } from "@/types/listing.types";
import { formatNumber } from "@/lib/formatNumber";

export const CURRENCY_SIGNS: Record<string, string> = {
  GEL: "₾",
  USD: "$",
  EUR: "€",
};

/** A price of zero means that the seller wants to agree on it. */
export const formatPrice = ({
  price,
  currency,
}: Pick<ListingSummary, "price" | "currency">) =>
  price > 0
    ? `${formatNumber(price)} ${CURRENCY_SIGNS[currency] ?? currency}`
    : "ფასი შეთანხმებით";
