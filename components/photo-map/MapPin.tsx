import { HoverLink } from "@/components/ui/HoverLink";
import { openHere } from "@/lib/openHere";
import { cn } from "@/lib/utils";
import type { MapItem } from "./mapItem";
import { PinPhoto } from "./PinPhoto";
import type { Pin } from "./pins";

interface MapPinProps<T> {
  pin: Pin<T>;
  isOpen: boolean;
  /** Whether another one is open: the rest step back. */
  isDimmed: boolean;
  isSmall: boolean;
  onOpen: (id: string) => void;
  onSplit: (items: T[]) => void;
  onHover: (pin: Pin<T> | null) => void;
}

/** A photo on the map. One car opens; several bring the map closer. */
export function MapPin<T extends MapItem>(props: MapPinProps<T>) {
  const { pin, isOpen, isDimmed, isSmall, onOpen, onSplit, onHover } = props;
  const { items, x, y } = pin;
  const [item] = items;
  const others = items.length - 1;

  const shared = {
    style: { left: x, top: y },
    onPointerEnter: () => onHover(pin),
    onPointerLeave: () => onHover(null),
    onFocus: () => onHover(pin),
    onBlur: () => onHover(null),
    className: cn(
      "absolute -translate-x-1/2 -translate-y-1/2 rounded-md ring-2 ring-background transition-[left,top,scale,opacity] duration-300 hover:z-10 hover:scale-125 hover:opacity-100 motion-reduce:transition-none",
      isSmall ? "h-6 w-9" : "h-10 w-15",
      isOpen && "z-10 scale-125 ring-highlight",
      isDimmed && "opacity-50",
    ),
  };

  if (others > 0) {
    return (
      <button
        type="button"
        aria-label={`${items.length} მანქანა`}
        onClick={() => onSplit(items)}
        {...shared}
      >
        <PinPhoto item={items.find(({ photoUrl }) => photoUrl) ?? item} />
        <span className="absolute -top-2 -right-2 rounded-md bg-highlight px-1 text-2xs font-semibold text-background">
          +{others}
        </span>
      </button>
    );
  }

  return (
    <HoverLink
      href={item.href}
      aria-label={item.title}
      aria-current={isOpen || undefined}
      onClick={(event) => openHere(event, () => onOpen(item.id))}
      {...shared}
    >
      <PinPhoto item={item} />
    </HoverLink>
  );
}
