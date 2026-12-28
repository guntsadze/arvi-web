import { MoveHorizontal, MoveVertical } from "lucide-react";
import { Select } from "@/components/ui/Select";
import { cn } from "@/lib/utils";
import type { MapCar } from "@/types/carMap.types";
import { AXES, type AxisKey } from "./axes";
import { namesOf, type AxisFilter } from "./axisScale";

const OPTIONS = Object.entries(AXES).map(([value, { label }]) => ({
  value,
  label,
}));

interface AxisPickerProps {
  cars: MapCar[];
  filter: AxisFilter;
  isVertical?: boolean;
  onPick: (key: AxisKey) => void;
  onChange: (filter: AxisFilter) => void;
}

/** What the axis shows, and its names when it is not made of numbers. */
export function AxisPicker(props: AxisPickerProps) {
  const { cars, filter, isVertical = false, onPick, onChange } = props;
  const { key, names } = filter;
  const Icon = isVertical ? MoveVertical : MoveHorizontal;

  const toggle = (name: string) =>
    onChange({
      ...filter,
      names: names.includes(name)
        ? names.filter((picked) => picked !== name)
        : [...names, name],
    });

  return (
    <div className="flex min-w-0 items-center gap-3">
      <Icon size={18} className="shrink-0 text-text-secondary" />
      <div className="w-52 shrink-0">
        <Select
          aria-label={isVertical ? "ვერტიკალური ღერძი" : "ჰორიზონტალური ღერძი"}
          options={OPTIONS}
          value={key}
          onChange={(event) => onPick(event.target.value as AxisKey)}
        />
      </div>
      <div className="thin-scrollbar flex max-h-18 flex-wrap gap-1.5 overflow-y-auto">
        {namesOf(cars, key).map((name) => {
          const isPicked = names.includes(name);
          return (
            <button
              key={name}
              type="button"
              aria-pressed={isPicked}
              onClick={() => toggle(name)}
              className={cn(
                "h-8 rounded-md px-3 text-xs font-medium transition-colors",
                isPicked
                  ? "bg-highlight text-background"
                  : "bg-surface-2 text-text-secondary hover:text-text-primary",
              )}
            >
              {name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
