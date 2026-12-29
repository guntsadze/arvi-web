import {
  across,
  upwards,
  type LayoutFor,
} from "@/components/photo-map/mapLayout";
import { formatNumber } from "@/lib/formatNumber";
import { priceTicks, roundTicks } from "@/components/photo-map/ticks";
import type { PlacedListing } from "./listingItem";

type Range = [from: number, to: number];

/** The part of the map on the screen. */
export interface MapView {
  years: Range;
  /** In lari. */
  prices: Range;
}

const PRICE_MARGIN = 1.3;
const YEAR_MARGIN = 1;
const YEAR_WIDTH = 80;
const PRICE_HEIGHT = 60;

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

const alongYears = (year: number, view: MapView) => along(year, view.years);

/** By how many times the price differs: 1,000 is as far from 2,000 as 10,000 from 20,000. */
const alongPrices = (price: number, { prices: [from, to] }: MapView) =>
  along(Math.log(price), [Math.log(from), Math.log(to)]);

export const layoutOf =
  (view: MapView): LayoutFor<PlacedListing> =>
  (size) => ({
    place: ({ year, priceGel }) => ({
      x: across(alongYears(year, view), size),
      y: upwards(alongPrices(priceGel, view), size),
    }),
    xTicks: roundTicks(view.years, size.width / YEAR_WIDTH).map((year) => ({
      at: across(alongYears(year, view), size),
      label: String(year),
    })),
    yTicks: priceTicks(view.prices, size.height / PRICE_HEIGHT).map(
      (price) => ({
        at: upwards(alongPrices(price, view), size),
        label: `${formatNumber(price)} ₾`,
      }),
    ),
  });

export const isInView = ({ year, priceGel }: PlacedListing, view: MapView) =>
  year >= view.years[0] &&
  year <= view.years[1] &&
  priceGel >= view.prices[0] &&
  priceGel <= view.prices[1];
