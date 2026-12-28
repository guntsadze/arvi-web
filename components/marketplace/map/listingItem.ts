import { formatPrice } from "@/components/marketplace/listing/formatPrice";
import {
  carPicture,
  joinFacts,
  kilometres,
  type MapItem,
} from "@/components/photo-map/mapItem";
import type { MapListing } from "@/types/listingMap.types";

/** A listing that has a place on the map. */
export interface PlacedListing extends MapItem {
  year: number;
  priceGel: number;
}

const itemOf = (listing: MapListing): MapItem => {
  const { id, title, car, location } = listing;
  return {
    id,
    href: `/listings/${id}`,
    title: car ? `${car.make} ${car.model}` : title,
    facts: joinFacts([car?.year, kilometres(car?.mileage), location]),
    note: formatPrice(listing),
    ...carPicture(car),
  };
};

/** Those with a year and a price that can be compared, and the rest. */
export function sortByPlace(listings: MapListing[]) {
  const placed: PlacedListing[] = [];
  const toAgree: MapItem[] = [];
  const others: MapItem[] = [];

  for (const listing of listings) {
    const { price, priceGel, car } = listing;
    const item = itemOf(listing);
    if (priceGel && car?.year)
      placed.push({ ...item, priceGel, year: car.year });
    else if (price <= 0) toAgree.push(item);
    else others.push(item);
  }
  return { placed, toAgree, others };
}
