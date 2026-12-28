import { Loading, Skeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/utils";

/** Where the photos stand until the real ones come, in percent of the map. */
const PLACES = [
  { left: 14, top: 78 },
  { left: 23, top: 62 },
  { left: 31, top: 84 },
  { left: 38, top: 55 },
  { left: 45, top: 70 },
  { left: 52, top: 42 },
  { left: 58, top: 63 },
  { left: 64, top: 30 },
  { left: 71, top: 50 },
  { left: 77, top: 22 },
  { left: 84, top: 40 },
  { left: 90, top: 14 },
];
const LINES = [20, 40, 60, 80];

/** The cars' map before its cars are known. Give it the height of the map. */
export const MapSkeleton = ({ className }: { className: string }) => (
  <Loading className={cn("relative overflow-hidden", className)}>
    {LINES.map((at) => (
      <div key={at}>
        <div
          style={{ top: `${at}%` }}
          className="absolute inset-x-0 h-px bg-surface-2"
        />
        <div
          style={{ left: `${at}%` }}
          className="absolute inset-y-0 w-px bg-surface-2"
        />
      </div>
    ))}
    {PLACES.map(({ left, top }) => (
      <div
        key={left}
        style={{ left: `${left}%`, top: `${top}%` }}
        className="absolute -translate-x-1/2 -translate-y-1/2"
      >
        <Skeleton className="h-10 w-15" />
      </div>
    ))}
  </Loading>
);
