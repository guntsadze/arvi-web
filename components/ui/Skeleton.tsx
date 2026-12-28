import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** A grey block in the size of what is about to come. */
export const Skeleton = ({ className }: { className?: string }) => (
  <div
    className={cn(
      "animate-pulse rounded-md bg-surface-2 motion-reduce:animate-none",
      className,
    )}
  />
);

interface LoadingProps {
  className?: string;
  children: ReactNode;
}

/** Around the blocks: a screen reader hears one word instead of them. */
export const Loading = ({ className, children }: LoadingProps) => (
  <div role="status" aria-label="იტვირთება" className={className}>
    {children}
  </div>
);
