import { ItemLink } from "./ItemLink";
import type { MapItem } from "./mapItem";

interface ItemRowProps {
  title: string;
  items: MapItem[];
  onOpen: (id: string) => void;
}

/** What has no place on a map, when there is no map to keep it on. */
export function ItemRow({ title, items, onOpen }: ItemRowProps) {
  if (items.length === 0) return null;

  return (
    <section className="mt-6">
      <h2 className="mb-2 font-semibold text-text-primary">{title}</h2>
      <ul className="flex flex-wrap gap-x-6 gap-y-3">
        {items.map((item) => (
          <li key={item.id}>
            <ItemLink item={item} onOpen={onOpen} />
          </li>
        ))}
      </ul>
    </section>
  );
}
