import { HoverLink } from "@/components/ui/HoverLink";
import { openHere } from "@/lib/openHere";
import { joinFacts, type MapItem } from "./mapItem";
import { PinPhoto } from "./PinPhoto";

interface ItemLinkProps {
  item: MapItem;
  onOpen: (id: string) => void;
}

/** One car in a list: a small photo and two lines about it. */
export const ItemLink = ({ item, onOpen }: ItemLinkProps) => (
  <HoverLink
    href={item.href}
    onClick={(event) => openHere(event, () => onOpen(item.id))}
    className="group flex items-center gap-3 text-sm"
  >
    <span className="h-12 w-18 shrink-0">
      <PinPhoto item={item} />
    </span>
    <span className="min-w-0">
      <span className="block truncate font-medium text-text-primary group-hover:underline">
        {item.title}
      </span>
      <span className="block truncate text-text-secondary">
        {joinFacts([item.facts, item.note])}
      </span>
    </span>
  </HoverLink>
);
