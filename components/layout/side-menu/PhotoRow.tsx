import { useRef } from "react";
import { HoverLink } from "@/components/ui/HoverLink";
import type { LucideIcon } from "lucide-react";
import { useDragScroll } from "@/hooks/useDragScroll";
import { SidePhoto } from "./SidePhoto";

export interface PhotoRowItem {
  id: string;
  href: string;
  name: string;
  photo?: string | { url: string } | null;
  icon: LucideIcon;
  isOnline?: boolean;
}

interface PhotoRowProps {
  items: PhotoRowItem[];
  loading: boolean;
}

/** Photos that scroll sideways. The height is the same whatever is inside. */
export function PhotoRow({ items, loading }: PhotoRowProps) {
  const row = useRef<HTMLDivElement>(null);
  useDragScroll(row);

  return (
    <div
      ref={row}
      className="scrollbar-hide flex h-24 cursor-grab gap-2 overflow-x-auto overflow-y-hidden px-3 select-none active:cursor-grabbing"
    >
      {loading &&
        [1, 2, 3, 4].map((place) => (
          <div
            key={place}
            className="h-16 w-16 shrink-0 animate-pulse rounded-md bg-surface-2"
          />
        ))}
      {!loading && items.length === 0 && (
        <p className="self-center text-sm text-text-secondary">სია ცარიელია</p>
      )}
      {items.map(({ id, href, name, photo, icon, isOnline }) => (
        <HoverLink
          key={id}
          href={href}
          title={name}
          className="group w-16 shrink-0"
        >
          <span className="relative block">
            <SidePhoto url={photo} icon={icon} isLarge />
            {isOnline && (
              <span className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full border-2 border-surface-1 bg-success" />
            )}
          </span>
          <span className="mt-1 block truncate text-center text-2xs text-text-secondary group-hover:text-text-primary">
            {name}
          </span>
        </HoverLink>
      ))}
    </div>
  );
}
