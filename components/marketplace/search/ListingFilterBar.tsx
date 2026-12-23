"use client";

import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { toSelectOptions } from "@/components/ui/Select";
import { useCarBrands } from "@/hooks/useCarBrands";
import { useCarModels } from "@/hooks/useCarModels";
import { CURRENCIES, type ListingFilters } from "@/types/listing.types";
import { FilterSelect } from "./FilterSelect";
import { NO_FILTERS, SORT_OPTIONS, yearOptions } from "./listingFilters";

interface ListingFilterBarProps {
  filters: ListingFilters;
  onChange: (filters: ListingFilters) => void;
}

/** What to look for in the marketplace and in which order. */
export function ListingFilterBar({ filters, onChange }: ListingFilterBarProps) {
  const brands = useCarBrands();
  const models = useCarModels(filters.make);
  const years = yearOptions();
  const hasFilters = Object.entries(filters).some(
    ([key, value]) => value !== NO_FILTERS[key as keyof ListingFilters],
  );

  /** Props that tie one control to its filter. */
  const bind = (key: keyof ListingFilters) => ({
    value: filters[key],
    onChange: (event: { target: { value: string } }) =>
      onChange({ ...filters, [key]: event.target.value }),
  });
  const bindPrice = (key: "minPrice" | "maxPrice", label: string) => ({
    placeholder: label,
    "aria-label": label,
    inputMode: "numeric" as const,
    value: filters[key],
    onChange: (event: { target: { value: string } }) =>
      onChange({ ...filters, [key]: event.target.value.replace(/\D/g, "") }),
  });

  return (
    <div className="mb-8 space-y-3">
      <Input
        type="search"
        placeholder="ძებნა"
        aria-label="ძებნა"
        leftIcon={<Search size={18} />}
        {...bind("query")}
      />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <FilterSelect
          label="ყველა მარკა"
          options={brands.toSorted((a, b) => a.label.localeCompare(b.label))}
          value={filters.make}
          // A model belongs to its make.
          onChange={(event) =>
            onChange({ ...filters, make: event.target.value, model: "" })
          }
        />
        <FilterSelect
          label="ყველა მოდელი"
          options={models}
          disabled={!filters.make}
          {...bind("model")}
        />
        <FilterSelect label="წლიდან" options={years} {...bind("yearFrom")} />
        <FilterSelect label="წლამდე" options={years} {...bind("yearTo")} />
        <Input {...bindPrice("minPrice", "ფასიდან")} />
        <Input {...bindPrice("maxPrice", "ფასამდე")} />
        <FilterSelect
          label="ყველა ვალუტა"
          options={toSelectOptions(CURRENCIES)}
          {...bind("currency")}
        />
        <FilterSelect options={SORT_OPTIONS} {...bind("sortBy")} />
      </div>
      {hasFilters && (
        <Button variant="ghost" size="sm" onClick={() => onChange(NO_FILTERS)}>
          <X size={16} />
          გასუფთავება
        </Button>
      )}
    </div>
  );
}
