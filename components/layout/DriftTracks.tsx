import { useRef } from "react";
import { usePathname } from "next/navigation";
import { useDriftTracks } from "@/hooks/useDriftTracks";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { hasTiledFloor } from "./isFocusedPage";

/** Tyre marks behind the page, where the mouse went. They fade in seconds. */
export function DriftTracks() {
  const hasMouse = useMediaQuery(
    "(hover: hover) and (prefers-reduced-motion: no-preference)",
  );
  const hasFloor = hasTiledFloor(usePathname());

  return hasMouse && !hasFloor && <Tracks />;
}

function Tracks() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useDriftTracks(canvas);

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full text-text-secondary"
    />
  );
}
