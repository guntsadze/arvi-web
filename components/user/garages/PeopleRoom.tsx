import type { ReactNode } from "react";

interface PeopleRoomProps {
  heading: ReactNode;
  garage: ReactNode;
  /** Everyone else, along the lower edge. */
  strip: ReactNode;
}

/** The three parts of the people page. They fill the screen under the bars. */
export const PeopleRoom = ({ heading, garage, strip }: PeopleRoomProps) => (
  <div className="flex min-h-[calc(100dvh-7rem)] flex-col pt-4 pb-2 lg:min-h-[calc(100dvh-4rem)]">
    <div className="px-4">{heading}</div>
    {/* The carousel is three times as wide as it is high, so the height that
        is left decides how wide it may get. */}
    <div className="mx-auto flex w-full max-w-[max(20rem,calc((100dvh-21.5rem)*3))] flex-1 flex-col px-4 pt-4">
      {garage}
    </div>
    {strip}
  </div>
);
