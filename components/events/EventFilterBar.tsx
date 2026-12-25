import { FilterSelect } from "@/components/marketplace/search/FilterSelect";
import { Button } from "@/components/ui/Button";
import { toSelectOptions } from "@/components/ui/Select";
import { CITIES, EVENT_TYPES } from "@/constants/eventOptions";
import { requireLogin } from "@/lib/requireLogin";
import { cn } from "@/lib/utils";
import { useAppSelector } from "@/store/hooks";
import { selectIsAuthenticated } from "@/store/slices/userSlice";
import type { EventFilters } from "@/types/event.types";

const SCOPES = [
  { value: "", label: "მომავალი" },
  { value: "mine", label: "ჩემი" },
];

interface EventFilterBarProps {
  filters: EventFilters;
  onChange: (filters: EventFilters) => void;
}

export function EventFilterBar({ filters, onChange }: EventFilterBarProps) {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const choose = (change: Partial<EventFilters>) =>
    onChange({ ...filters, ...change });

  return (
    <div className="grid flex-1 grid-cols-2 gap-2 sm:flex">
      {SCOPES.map(({ value, label }) => (
        <Button
          key={label}
          variant="secondary"
          aria-pressed={filters.scope === value}
          onClick={() =>
            value && !isAuthenticated
              ? requireLogin()
              : choose({ scope: value })
          }
          className={cn(
            filters.scope === value
              ? "border-highlight"
              : "bg-transparent text-text-secondary",
          )}
        >
          {label}
        </Button>
      ))}
      <div className="sm:w-40">
        <FilterSelect
          label="ყველა ტიპი"
          aria-label="ტიპი"
          options={EVENT_TYPES}
          value={filters.type}
          onChange={(event) => choose({ type: event.target.value })}
        />
      </div>
      <div className="sm:w-40">
        <FilterSelect
          label="ყველა ქალაქი"
          aria-label="ქალაქი"
          options={toSelectOptions(CITIES)}
          value={filters.location}
          onChange={(event) => choose({ location: event.target.value })}
        />
      </div>
    </div>
  );
}
