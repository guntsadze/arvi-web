import {
  CARS_MAP_HEIGHT,
  MARKET_MAP_HEIGHT,
} from "@/components/photo-map/mapHeights";
import { CarRowsSkeleton, ListingTilesSkeleton } from "./CarSkeletons";
import { MapSkeleton } from "./MapSkeleton";

/** What is for sale: a map on a large screen, cards on a small one. */
export const MarketSkeleton = () => (
  <>
    <MapSkeleton className={`hidden lg:block ${MARKET_MAP_HEIGHT}`} />
    <div className="lg:hidden">
      <ListingTilesSkeleton count={4} />
    </div>
  </>
);

/** Everyone's cars: a map on a large screen, rows on a small one. */
export const CarsSkeleton = () => (
  <>
    <MapSkeleton className={`hidden lg:block ${CARS_MAP_HEIGHT}`} />
    <div className="lg:hidden">
      <CarRowsSkeleton count={6} />
    </div>
  </>
);
