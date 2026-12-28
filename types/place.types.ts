export interface MapPoint {
  latitude: number;
  longitude: number;
}

/** Where a listing's car can be seen. */
export interface ListingPlace extends MapPoint {
  address?: string;
  /** False: buyers see only the neighbourhood, and the point is not exact. */
  isExact: boolean;
}

/** An address as GET /places returns it. */
export interface FoundPlace extends MapPoint {
  address: string | null;
  area: string | null;
  city: string | null;
}
