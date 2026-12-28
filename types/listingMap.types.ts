import type { ListingSummary } from "./listing.types";

/** One listing as GET /marketplace/map returns it. */
export interface MapListing extends ListingSummary {
  /** Null while the exchange rate is unknown. */
  priceGel: number | null;
}
