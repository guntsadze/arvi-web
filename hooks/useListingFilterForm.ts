import { NO_FILTERS } from "@/components/marketplace/search/listingFilters";
import { useCarBrands } from "@/hooks/useCarBrands";
import { useCarModels } from "@/hooks/useCarModels";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  changeFilters,
  clearFilters,
} from "@/store/slices/listingFiltersSlice";
import type { ListingFilters } from "@/types/listing.types";

type ChangeEvent = { target: { value: string } };

/** The marketplace search form, whatever it looks like. */
export function useListingFilterForm() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.listingFilters);
  const brands = useCarBrands();
  const models = useCarModels(filters.make);
  const change = (changes: Partial<ListingFilters>) =>
    dispatch(changeFilters(changes));

  return {
    filters,
    change,
    clear: () => dispatch(clearFilters()),
    hasFilters: Object.entries(filters).some(
      ([key, value]) => value !== NO_FILTERS[key as keyof ListingFilters],
    ),
    /** Props that tie one control to its filter. */
    bind: (key: keyof ListingFilters) => ({
      value: filters[key],
      onChange: (event: ChangeEvent) => change({ [key]: event.target.value }),
    }),
    bindPrice: (key: "minPrice" | "maxPrice") => ({
      inputMode: "numeric" as const,
      value: filters[key],
      onChange: (event: ChangeEvent) =>
        change({ [key]: event.target.value.replace(/\D/g, "") }),
    }),
    makeProps: {
      options: brands.toSorted((a, b) => a.label.localeCompare(b.label)),
      value: filters.make,
      // A model belongs to its make.
      onChange: (event: ChangeEvent) =>
        change({ make: event.target.value, model: "" }),
    },
    modelProps: {
      options: models,
      disabled: !filters.make,
      value: filters.model,
      onChange: (event: ChangeEvent) => change({ model: event.target.value }),
    },
  };
}
