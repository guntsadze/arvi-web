"use client";

import { useRef } from "react";
import { useTileTrail } from "@/hooks/useTileTrail";
import type { floorTiles } from "@/lib/floorTiles";
import { cn } from "@/lib/utils";

interface TiledFloorProps {
  floor: ReturnType<typeof floorTiles>;
  /** The element around the floor in which it follows the mouse. */
  room: string;
  className: string;
}

/** A floor behind something. The tiles under the mouse light up. */
export function TiledFloor({ floor, room, className }: TiledFloorProps) {
  const svg = useRef<SVGSVGElement>(null);
  useTileTrail(svg, room);

  return (
    <svg
      ref={svg}
      aria-hidden
      viewBox={`0 0 ${floor.width} ${floor.depth}`}
      preserveAspectRatio="xMidYMid slice"
      className={cn("absolute -z-10", className)}
    >
      {floor.tiles.map((tile) => (
        <path
          key={tile}
          d={tile}
          fillOpacity={0}
          className="fill-text-primary stroke-border"
        />
      ))}
    </svg>
  );
}
