"use client";

import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { toSelectOptions } from "@/components/ui/Select";
import { useListingFilterForm } from "@/hooks/useListingFilterForm";
import { CURRENCIES } from "@/types/listing.types";
import { FilterSelect } from "./FilterSelect";
import { SORT_OPTIONS, yearOptions } from "./listingFilters";

/** The search above the listings. Large screens have it in the side menu. */
export function ListingFilterBar() {
  const form = useListingFilterForm();
  const { bind, bindPrice } = form;
  const years = yearOptions();

  return (
    <div className="mb-8 space-y-3 lg:hidden">
      <Input
        type="search"
        placeholder="ძებნა"
        aria-label="ძებნა"
        leftIcon={<Search size={18} />}
        {...bind("query")}
      />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <FilterSelect label="ყველა მარკა" {...form.makeProps} />
        <FilterSelect label="ყველა მოდელი" {...form.modelProps} />
        <FilterSelect label="წლიდან" options={years} {...bind("yearFrom")} />
        <FilterSelect label="წლამდე" options={years} {...bind("yearTo")} />
        <Input
          placeholder="ფასიდან"
          aria-label="ფასიდან"
          {...bindPrice("minPrice")}
        />
        <Input
          placeholder="ფასამდე"
          aria-label="ფასამდე"
          {...bindPrice("maxPrice")}
        />
        <FilterSelect
          label="ყველა ვალუტა"
          options={toSelectOptions(CURRENCIES)}
          {...bind("currency")}
        />
        <FilterSelect options={SORT_OPTIONS} {...bind("sortBy")} />
      </div>
      {form.hasFilters && (
        <Button variant="ghost" size="sm" onClick={form.clear}>
          <X size={16} />
          გასუფთავება
        </Button>
      )}
    </div>
  );
}
