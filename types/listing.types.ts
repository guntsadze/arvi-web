import type { Car } from "@/services/cars/cars.service";
import type { Inspection } from "./inspection.types";
import type { ListingPlace } from "./place.types";

export const CURRENCIES = ["GEL", "USD", "EUR"] as const;

/** One listing as GET /marketplace/search returns it. */
export interface ListingSummary {
  id: string;
  userId: string;
  title: string;
  price: number;
  currency: string;
  location: string;
  car?: Car | null;
}

/** One listing with everything its page shows. */
export interface ListingDetails extends ListingSummary {
  status: string;
  description?: string | null;
  user: {
    id: string;
    username: string | null;
    firstName?: string | null;
    lastName?: string | null;
    avatar?: { url: string } | null;
  };
  vehicleInspections?: Inspection[];
  place?: ListingPlace | null;
  /** The exact place, only for the seller. */
  ownPlace?: ListingPlace | null;
}

/** The marketplace search form. An empty string means "any". */
export type ListingFilters = Record<
  | "query"
  | "make"
  | "model"
  | "yearFrom"
  | "yearTo"
  | "minPrice"
  | "maxPrice"
  | "currency"
  | "sortBy",
  string
>;

/** What POST /marketplace takes to put a car up for sale. */
export interface SellCarInput {
  type: "CAR";
  carId: string;
  title: string;
  price: number;
  currency: string;
  location: string;
  place: ListingPlace | null;
  description?: string;
  inspection?: Inspection;
}
