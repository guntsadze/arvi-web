import { Loading, Skeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/utils";

interface RowsSkeletonProps {
  count: number;
  /** Beside a round photo, or a square one. */
  isSquare?: boolean;
  className?: string;
}

/** People, chats or notifications: a photo with two lines beside it. */
export const RowsSkeleton = (props: RowsSkeletonProps) => {
  const { count, isSquare = false, className } = props;
  return (
    <Loading className={className}>
      {Array.from({ length: count }, (_, place) => (
        <div key={place} className="flex items-center gap-3 py-1.5">
          <Skeleton
            className={cn("h-10 w-10 shrink-0", !isSquare && "rounded-full")}
          />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3 w-1/2" />
            <Skeleton className="h-2.5 w-1/3" />
          </div>
        </div>
      ))}
    </Loading>
  );
};

/** Posts of the feed, a group or a profile. */
export const PostsSkeleton = ({ count }: { count: number }) => (
  <Loading className="space-y-2">
    {Array.from({ length: count }, (_, place) => (
      <div
        key={place}
        className="glass space-y-4 rounded-lg border border-border bg-surface-1 p-4"
      >
        <div className="flex items-center gap-3">
          <Skeleton className="h-10 w-10 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-3 w-32" />
            <Skeleton className="h-2.5 w-20" />
          </div>
        </div>
        <Skeleton className="h-3 w-4/5" />
        <Skeleton className="h-56" />
      </div>
    ))}
  </Loading>
);

/** The other person's messages on the left, one's own on the right. */
const BUBBLES = [
  "w-2/5",
  "w-1/2",
  "ml-auto w-1/3",
  "w-3/5",
  "ml-auto w-1/2",
  "ml-auto w-1/4",
];

/** A chat, filled from the bottom like the real one. */
export const MessagesSkeleton = () => (
  <Loading className="flex flex-1 flex-col justify-end gap-3 overflow-hidden p-3">
    {BUBBLES.map((bubble) => (
      <Skeleton key={bubble} className={cn("h-9 shrink-0", bubble)} />
    ))}
  </Loading>
);
