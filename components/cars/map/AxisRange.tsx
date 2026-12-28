import type { MapCar } from "@/types/carMap.types";
import { axisOf, formatOn } from "./axes";
import { limitsOf, type AxisFilter } from "./axisScale";
import { RangeTrack } from "./RangeTrack";

interface AxisRangeProps {
  cars: MapCar[];
  filter: AxisFilter;
  isVertical?: boolean;
  onChange: (filter: AxisFilter) => void;
}

/** The rings of an axis with numbers. An axis with names has none. */
export function AxisRange(props: AxisRangeProps) {
  const { cars, filter, isVertical, onChange } = props;
  const axis = axisOf(filter.key);
  const limits = limitsOf(cars, filter.key);
  if (!("step" in axis) || !limits) return null;

  return (
    <RangeTrack
      label={axis.label}
      limits={limits}
      range={filter.range}
      step={axis.step}
      format={(value) => formatOn(filter.key, value)}
      isVertical={isVertical}
      onChange={(range) => onChange({ ...filter, range })}
    />
  );
}
