import type { ListingFilters } from "@/types/listing.types";

export const NO_FILTERS: ListingFilters = {
  query: "",
  make: "",
  model: "",
  yearFrom: "",
  yearTo: "",
  minPrice: "",
  maxPrice: "",
  currency: "",
  sortBy: "newest",
};

export const SORT_OPTIONS = [
  { value: "newest", label: "ჯერ ახალი", short: "ახალი" },
  { value: "priceAsc", label: "ჯერ იაფი", short: "იაფი" },
  { value: "priceDesc", label: "ჯერ ძვირი", short: "ძვირი" },
  { value: "popular", label: "ჯერ პოპულარული", short: "პოპულარული" },
];

const OLDEST_YEAR = 1950;

/** Next year is included: new models are sold before it begins. */
export const yearOptions = () => {
  const newest = new Date().getFullYear() + 1;
  return Array.from({ length: newest - OLDEST_YEAR + 1 }, (_, i) => {
    const year = String(newest - i);
    return { value: year, label: year };
  });
};
