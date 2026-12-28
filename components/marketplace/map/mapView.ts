import type { MapListing, PlacedListing } from "@/types/listingMap.types";

type Range = [from: number, to: number];

/** The part of the map on the screen. */
export interface MapView {
  years: Range;
  /** In lari. */
  prices: Range;
}

export interface MapSize {
  width: number;
  height: number;
}

/** Room around the cars: the prices are written on the left, the years below. */
const EDGE = { left: 84, right: 44, top: 32, bottom: 48 };

const PRICE_MARGIN = 1.3;
const YEAR_MARGIN = 1;

/** Those with a year and a price that can be compared, and the rest. */
export function splitByPlace(listings: MapListing[]) {
  const placed: PlacedListing[] = [];
  const unplaced: MapListing[] = [];

  for (const listing of listings) {
    const { priceGel, car } = listing;
    if (priceGel && car?.year)
      placed.push({ ...listing, priceGel, year: car.year });
    else unplaced.push(listing);
  }
  return { placed, unplaced };
}

/** Just enough of the map to see all of these. */
export function viewOf(listings: PlacedListing[]): MapView {
  const years = listings.map(({ year }) => year);
  const prices = listings.map(({ priceGel }) => priceGel);
  return {
    years: [Math.min(...years) - YEAR_MARGIN, Math.max(...years) + YEAR_MARGIN],
    prices: [
      Math.min(...prices) / PRICE_MARGIN,
      Math.max(...prices) * PRICE_MARGIN,
    ],
  };
}

/** How far along a range something is, from 0 to 1. */
const along = (value: number, [from, to]: Range) =>
  (value - from) / (to - from);

export const xOf = (year: number, view: MapView, size: MapSize) =>
  EDGE.left + along(year, view.years) * (size.width - EDGE.left - EDGE.right);

/** By how many times the price differs: 1,000 is as far from 2,000 as 10,000 from 20,000. */
export const yOf = (price: number, view: MapView, size: MapSize) => {
  const [from, to] = view.prices;
  const height = size.height - EDGE.top - EDGE.bottom;
  const up = along(Math.log(price), [Math.log(from), Math.log(to)]);
  return EDGE.top + (1 - up) * height;
};

export const isInView = ({ year, priceGel }: PlacedListing, view: MapView) =>
  year >= view.years[0] &&
  year <= view.years[1] &&
  priceGel >= view.prices[0] &&
  priceGel <= view.prices[1];
