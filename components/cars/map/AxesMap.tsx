import { useState } from "react";
import { CARS_MAP_HEIGHT } from "@/components/photo-map/mapHeights";
import { EDGE } from "@/components/photo-map/mapLayout";
import { ItemMenu } from "@/components/photo-map/ItemMenu";
import { PhotoMap } from "@/components/photo-map/PhotoMap";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { MapCar } from "@/types/carMap.types";
import { isKnown } from "./axes";
import { AxisPicker } from "./AxisPicker";
import { AxisRange } from "./AxisRange";
import { closeUpOn, scaleOf } from "./axisScale";
import { itemOf, layoutOf, type CarItem } from "./carItem";
import { useAxes } from "./useAxes";

const NO_ITEMS: CarItem[] = [];

interface AxesMapProps {
  cars: MapCar[];
  openId: string | null;
  onOpen: (id: string) => void;
}

/** Cars on two axes of one's own choice. The axes are the filters too. */
export function AxesMap({ cars, openId, onOpen }: AxesMapProps) {
  const axes = useAxes({ x: "year", y: "mileage" });
  const { x, y, setAxes, pick, change, clear, isFiltered } = axes;
  const [together, setTogether] = useState({ x, y, items: NO_ITEMS });

  const scales = [scaleOf(cars, x), scaleOf(cars, y)];
  const shown = cars
    .filter((car) => scales.every(({ place }) => place(car) !== null))
    .map(itemOf);
  const unknown = cars
    .filter((car) => !isKnown(car, x.key) || !isKnown(car, y.key))
    .map(itemOf);

  // Another filter moves the cars, so they may not be together any more.
  const samePlace = together.x === x && together.y === y ? together.items : [];

  const map = (
    <PhotoMap
      items={shown}
      layoutFor={layoutOf(cars, x, y)}
      openId={openId}
      onOpen={onOpen}
      onTogether={(items, comesApart) => {
        const close = items.map(({ car }) => car);
        const closer = { x: closeUpOn(close, x), y: closeUpOn(close, y) };
        if (comesApart(layoutOf(cars, closer.x, closer.y))) setAxes(closer);
        else setTogether({ x, y, items });
      }}
      className="h-full"
    />
  );
  if (openId) {
    // It stays in sight while the open car is read.
    return <div className="sticky top-16 z-20 bg-background">{map}</div>;
  }

  return (
    <div className={cn("flex flex-col gap-3", CARS_MAP_HEIGHT)}>
      <div className="flex items-center justify-between gap-6">
        <AxisPicker
          cars={cars}
          filter={y}
          isVertical
          onPick={(key) => pick("y", key)}
          onChange={(filter) => change("y", filter)}
        />
        <div className="flex shrink-0 items-center gap-3 text-sm text-text-secondary">
          {isFiltered && (
            <Button variant="secondary" size="sm" onClick={clear}>
              გასუფთავება
            </Button>
          )}
          {samePlace.length > 0 && (
            <ItemMenu
              title="ერთ ადგილას"
              items={samePlace}
              align="right"
              startsOpen
              onOpen={onOpen}
              onClose={() => setTogether({ x, y, items: NO_ITEMS })}
            />
          )}
          {!isFiltered && (
            <ItemMenu
              title="მითითებული არ არის"
              items={unknown}
              align="right"
              onOpen={onOpen}
            />
          )}
          <span aria-live="polite">{shown.length} მანქანა</span>
        </div>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[1.5rem_minmax(0,1fr)] grid-rows-[minmax(0,1fr)_1.5rem]">
        <div
          className="flex justify-center"
          style={{ paddingTop: EDGE.top, paddingBottom: EDGE.bottom }}
        >
          <AxisRange
            cars={cars}
            filter={y}
            isVertical
            onChange={(filter) => change("y", filter)}
          />
        </div>
        {map}
        <div
          className="col-start-2 flex items-center"
          style={{ paddingLeft: EDGE.left, paddingRight: EDGE.right }}
        >
          <AxisRange
            cars={cars}
            filter={x}
            onChange={(filter) => change("x", filter)}
          />
        </div>
      </div>

      <AxisPicker
        cars={cars}
        filter={x}
        onPick={(key) => pick("x", key)}
        onChange={(filter) => change("x", filter)}
      />
    </div>
  );
}
