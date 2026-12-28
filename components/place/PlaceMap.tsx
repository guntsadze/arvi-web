"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import type { MapPoint } from "@/types/place.types";
import { createMap, type ReadyMap } from "./createMap";
import { drawArea, drawPin } from "./drawPlace";
import "maplibre-gl/dist/maplibre-gl.css";
import "./placeMap.css";

const STREET_ZOOM = 15.5;
const AREA_ZOOM = 13;

interface PlaceMapProps {
  point: MapPoint | null;
  /** A circle over the neighbourhood instead of a pin. */
  isArea?: boolean;
  /** A click or a dragged pin chooses another point. */
  onPick?: (point: MapPoint) => void;
  className?: string;
}

/** A map of Georgia with one place on it. */
export function PlaceMap({ point, isArea, onPick, className }: PlaceMapProps) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme !== "light";
  const isInPage = !onPick;
  const box = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState<ReadyMap | null>(null);
  const [hasFailed, setHasFailed] = useState(false);
  const pick = useEffectEvent((chosen: MapPoint) => onPick?.(chosen));

  useEffect(() => {
    // Its own element: a map being replaced still holds the previous one.
    const container = document.createElement("div");
    // Inline: the library sets another position in its own styles.
    Object.assign(container.style, { position: "absolute", inset: "0" });
    box.current?.append(container);
    let isCurrent = true;
    const creating = createMap(container, { isDark, isInPage });
    creating.then(
      (created) => {
        if (!isCurrent) return;
        created.map.on("click", ({ lngLat }) =>
          pick({ latitude: lngLat.lat, longitude: lngLat.lng }),
        );
        setReady(created);
      },
      () => isCurrent && setHasFailed(true),
    );
    return () => {
      isCurrent = false;
      setReady(null);
      container.remove();
      creating.then(
        ({ map }) => map.remove(),
        () => undefined,
      );
    };
  }, [isDark, isInPage]);

  const latitude = point?.latitude;
  const longitude = point?.longitude;
  useEffect(() => {
    if (!ready || latitude === undefined || longitude === undefined) return;
    const shown = { latitude, longitude };
    const zoom = isArea ? AREA_ZOOM : STREET_ZOOM;
    ready.map.easeTo({
      center: [longitude, latitude],
      zoom: isInPage ? zoom : Math.max(zoom, ready.map.getZoom()),
    });
    return isArea
      ? drawArea(ready, shown)
      : drawPin(ready, shown, isInPage ? undefined : pick);
  }, [ready, latitude, longitude, isArea, isInPage]);

  return (
    <div
      ref={box}
      className={cn(
        "place-map relative overflow-hidden rounded-md bg-surface-2",
        className,
      )}
    >
      {hasFailed && (
        <p className="absolute inset-0 grid place-items-center text-sm text-text-secondary">
          რუკა ვერ ჩაიტვირთა
        </p>
      )}
    </div>
  );
}
