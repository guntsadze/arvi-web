import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { NO_FILTERS } from "@/components/marketplace/search/listingFilters";
import type { ListingFilters } from "@/types/listing.types";

/** Shared, because the side menu has the form and the market has the results. */
const listingFiltersSlice = createSlice({
  name: "listingFilters",
  initialState: NO_FILTERS,
  reducers: {
    changeFilters: (
      filters,
      action: PayloadAction<Partial<ListingFilters>>,
    ) => ({
      ...filters,
      ...action.payload,
    }),
    clearFilters: () => NO_FILTERS,
  },
});

export const { changeFilters, clearFilters } = listingFiltersSlice.actions;
export default listingFiltersSlice.reducer;
