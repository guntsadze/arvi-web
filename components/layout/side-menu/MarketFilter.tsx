import type { ReactNode } from "react";
import { Search } from "lucide-react";
import { CURRENCY_SIGNS } from "@/components/marketplace/listing/formatPrice";
import { FilterSelect } from "@/components/marketplace/search/FilterSelect";
import {
  SORT_OPTIONS,
  yearOptions,
} from "@/components/marketplace/search/listingFilters";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { SwitchRow } from "@/components/ui/SwitchRow";
import { useListingFilterForm } from "@/hooks/useListingFilterForm";
import { CURRENCIES } from "@/types/listing.types";

const CURRENCY_OPTIONS = [
  { value: "", label: "ყველა" },
  ...CURRENCIES.map((value) => ({ value, label: CURRENCY_SIGNS[value] })),
];
const SHORT_SORT_OPTIONS = SORT_OPTIONS.map(({ value, short }) => ({
  value,
  label: short,
}));

/** The marketplace search, in the side menu while the market is open. */
export function MarketFilter() {
  const form = useListingFilterForm();
  const { filters, change, bind, bindPrice } = form;
  const years = yearOptions();

  return (
    <section
      aria-label="ფილტრი"
      className="shrink-0 space-y-3 rounded-md glass bg-surface-2/40 dark:bg-white/8 p-3"
    >
      <Input
        type="search"
        placeholder="ძებნა"
        aria-label="ძებნა"
        leftIcon={<Search size={18} />}
        {...bind("query")}
      />
      <Part title="მანქანა">
        <FilterSelect label="ყველა მარკა" {...form.makeProps} />
        <FilterSelect label="ყველა მოდელი" {...form.modelProps} />
      </Part>
      <Part title="წელი">
        <div className="flex gap-2">
          <FilterSelect label="დან" options={years} {...bind("yearFrom")} />
          <FilterSelect label="მდე" options={years} {...bind("yearTo")} />
        </div>
      </Part>
      <Part title="ფასი">
        <div className="flex gap-2">
          <Input
            placeholder="დან"
            aria-label="ფასიდან"
            {...bindPrice("minPrice")}
          />
          <Input
            placeholder="მდე"
            aria-label="ფასამდე"
            {...bindPrice("maxPrice")}
          />
        </div>
        <SwitchRow
          label="ვალუტა"
          options={CURRENCY_OPTIONS}
          value={filters.currency}
          onChange={(currency) => change({ currency })}
        />
      </Part>
      <Part title="დალაგება">
        <SwitchRow
          label="დალაგება"
          options={SHORT_SORT_OPTIONS}
          value={filters.sortBy}
          onChange={(sortBy) => change({ sortBy })}
        />
      </Part>
      <Button
        variant="secondary"
        className="w-full"
        disabled={!form.hasFilters}
        onClick={form.clear}
      >
        გასუფთავება
      </Button>
    </section>
  );
}

const Part = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="space-y-2">
    <p className="text-xs text-text-secondary">{title}</p>
    {children}
  </div>
);
