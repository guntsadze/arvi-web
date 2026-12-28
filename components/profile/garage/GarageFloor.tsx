import { TiledFloor } from "@/components/ui/TiledFloor";
import { floorTiles } from "@/lib/floorTiles";

const FLOOR = floorTiles({
  width: 1600,
  half: 14,
  farWidth: 60,
  nearWidth: 230,
  rows: [0, 18, 44, 82, 136, 206, 240],
});

/**
 * The floor under the cars, as wide as the page's middle part: `main` cuts off
 * the rest. It fades into the page above and below.
 */
export function GarageFloor() {
  return (
    <TiledFloor
      floor={FLOOR}
      room="main"
      className="-bottom-6 left-1/2 h-3/5 w-screen -translate-x-1/2 bg-surface-1 mask-[linear-gradient(transparent,black_45%,black_70%,transparent)]"
    />
  );
}
