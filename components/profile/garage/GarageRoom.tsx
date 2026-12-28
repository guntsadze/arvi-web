import type { ReactNode } from "react";

/**
 * The page around one's own garage. It fills the screen under the bars. The
 * carousel is three times as wide as it is high, so the height that is left
 * decides how wide it may get.
 */
export const GarageRoom = ({ children }: { children: ReactNode }) => (
  <div className="mx-auto flex min-h-[calc(100dvh-7rem)] max-w-[max(20rem,calc((100dvh-15rem)*3))] flex-col px-4 pt-4 pb-6 text-text-primary lg:min-h-[calc(100dvh-4rem)]">
    {children}
  </div>
);
