import { useRef, type ReactNode } from "react";
import { HoverLink } from "@/components/ui/HoverLink";
import type { LucideIcon } from "lucide-react";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { cn } from "@/lib/utils";
import { BoxedArrow } from "./BoxedArrow";

interface SideListProps<T> {
  icon: LucideIcon;
  title: string;
  /** The page with the whole list. */
  href: string;
  emptyText: string;
  /** Keeps what it has loaded, but takes no place. */
  isHidden?: boolean;
  /** Above the filter: a few rows, whatever height is left. */
  isAboveFilter?: boolean;
  fetchPage: (page: number) => Promise<unknown>;
  renderItem: (item: T) => ReactNode;
}

/** One list of the side menu. It scrolls inside its own share of the height. */
export function SideList<T extends { id: string }>(props: SideListProps<T>) {
  const { icon: Icon, title, href, emptyText, fetchPage, renderItem } = props;
  const { isHidden, isAboveFilter } = props;
  const box = useRef<HTMLDivElement>(null);
  const { data, loading, error } = useInfiniteScroll<T>(fetchPage, [], {
    containerRef: box,
  });
  const isEmpty = !loading && !error && data.length === 0;

  return (
    // A short list takes only what it needs and leaves the rest to the others.
    // On a low screen each keeps room for a row, or for an unfolded item, and
    // the menu scrolls.
    <section
      aria-label={title}
      className={cn(
        "flex flex-col overflow-hidden rounded-md glass bg-surface-2/40 transition-all duration-300 motion-reduce:transition-none dark:bg-white/8",
        isAboveFilter ? "flex-none" : "flex-1",
        isHidden
          ? // The negative margin takes away the gap as well.
            "invisible -mb-2 max-h-0 min-h-0 opacity-0"
          : "min-h-24 py-2 has-aria-expanded:min-h-104",
        !isHidden && (isAboveFilter ? "max-h-60" : "max-h-max"),
      )}
    >
      <h2 className="text-base font-semibold text-text-primary">
        <HoverLink
          href={href}
          className="group flex items-center gap-2 px-3 pt-1 pb-2"
        >
          <Icon size={17} className="text-text-secondary" />
          {title}
          <span className="ml-auto">
            <BoxedArrow />
          </span>
        </HoverLink>
      </h2>
      <div
        ref={box}
        data-side-list
        className="thin-scrollbar min-h-0 overflow-y-auto"
      >
        <ul>
          {data.map((item) => (
            <li key={item.id}>{renderItem(item)}</li>
          ))}
        </ul>
        {loading && data.length === 0 && <LoadingRows />}
        {isEmpty && (
          <p className="px-3 py-2 text-sm text-text-secondary">{emptyText}</p>
        )}
        {error && <p className="px-3 py-2 text-sm text-error">{error}</p>}
      </div>
    </section>
  );
}

const LoadingRows = () => (
  <div className="animate-pulse space-y-2.5 px-3 py-1.5">
    {[1, 2].map((row) => (
      <div key={row} className="flex items-center gap-2.5">
        <div className="h-10 w-10 shrink-0 rounded-md bg-surface-2" />
        <div className="h-3 w-1/2 rounded-md bg-surface-2" />
      </div>
    ))}
  </div>
);
