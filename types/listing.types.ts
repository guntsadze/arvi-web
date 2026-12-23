import type { MediaDto } from "@/services/media.service";
import type { Inspection } from "./inspection.types";

export const CURRENCIES = ["GEL", "USD", "EUR"] as const;

/** One listing as GET /marketplace/search returns it. */
export interface ListingSummary {
  id: string;
  title: string;
  price: number;
  currency: string;
  location: string;
  year?: number | null;
  car?: { photos?: MediaDto[] } | null;
}

/** What POST /marketplace takes to put a car up for sale. */
export interface SellCarInput {
  type: "CAR";
  carId: string;
  title: string;
  price: number;
  currency: string;
  location: string;
  description?: string;
  inspection?: Inspection;
}
