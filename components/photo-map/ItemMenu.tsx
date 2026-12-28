import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { useCloseOutside } from "@/hooks/useCloseOutside";
import { cn } from "@/lib/utils";
import { ItemLink } from "./ItemLink";
import type { MapItem } from "./mapItem";

interface ItemMenuProps {
  title: string;
  items: MapItem[];
  onOpen: (id: string) => void;
  /** Which edge of the button the list keeps to. */
  align: "left" | "right";
  startsOpen?: boolean;
  onClose?: () => void;
}

/** What can't be told apart on the map or has no place there, behind a button. */
export function ItemMenu(props: ItemMenuProps) {
  const { title, items, onOpen, align, startsOpen = false, onClose } = props;
  const [isOpen, setIsOpen] = useState(startsOpen);
  const area = useRef<HTMLDivElement>(null);

  const close = () => {
    setIsOpen(false);
    onClose?.();
  };
  useCloseOutside(area, isOpen, close);

  if (items.length === 0) return null;

  return (
    <div ref={area} className="relative">
      <Button
        variant="secondary"
        size="sm"
        aria-expanded={isOpen}
        onClick={() => (isOpen ? close() : setIsOpen(true))}
      >
        {title} · {items.length}
      </Button>
      {isOpen && (
        <ul
          className={cn(
            "drop-in thin-scrollbar absolute top-full z-30 mt-2 max-h-80 w-80 space-y-3 overflow-y-auto rounded-lg border border-border bg-surface-1 p-3",
            align === "left" ? "left-0" : "right-0",
          )}
        >
          {items.map((item) => (
            <li key={item.id}>
              <ItemLink
                item={item}
                onOpen={(id) => {
                  close();
                  onOpen(id);
                }}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
