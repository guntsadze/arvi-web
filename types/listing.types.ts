import type { MediaDto } from "@/services/media.service";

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
