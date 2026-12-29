import { useId, useState, type KeyboardEvent, type Ref } from "react";
import { Loader2, MapPin } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { usePlaceSearch } from "@/hooks/usePlaceSearch";
import { cn } from "@/lib/utils";
import type { FoundPlace } from "@/types/place.types";

interface PlaceSearchProps {
  /** The place that is chosen now. */
  chosen: string;
  error?: string;
  label?: string;
  inputRef: Ref<HTMLInputElement>;
  onChoose: (place: FoundPlace) => void;
}

/** Finds an address by the name of its street. */
export function PlaceSearch(props: PlaceSearchProps) {
  const { chosen, error, inputRef, onChoose } = props;
  const listId = useId();
  /** Null while nobody is typing: the field then shows the chosen place. */
  const [typed, setTyped] = useState<string | null>(null);
  const [active, setActive] = useState(0);
  const search = usePlaceSearch(typed ?? "");
  const { found } = search;

  const choose = (place: FoundPlace) => {
    setTyped(null);
    onChoose(place);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (typed === null) return;
    if (event.key === "Escape") setTyped(null);
    else if (event.key === "Enter") {
      if (found[active]) choose(found[active]);
    } else if (event.key === "ArrowDown")
      setActive(Math.min(active + 1, found.length - 1));
    else if (event.key === "ArrowUp") setActive(Math.max(active - 1, 0));
    else return;
    // Enter must not publish the listing while an address is being chosen.
    event.preventDefault();
  };

  return (
    <div className="relative">
      <Input
        ref={inputRef}
        label={props.label ?? "მისამართი"}
        leftIcon={
          search.isLoading ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <MapPin size={16} />
          )
        }
        error={
          search.hasFailed
            ? "ძებნა ვერ მოხერხდა, მონიშნე რუკაზე"
            : search.hasFoundNothing
              ? "ვერ მოიძებნა, მონიშნე რუკაზე"
              : error
        }
        role="combobox"
        aria-expanded={found.length > 0}
        aria-controls={listId}
        aria-activedescendant={found[active] && `${listId}-${active}`}
        autoComplete="off"
        value={typed ?? chosen}
        onChange={(event) => {
          setTyped(event.target.value);
          setActive(0);
        }}
        onFocus={(event) => event.target.select()}
        onBlur={() => setTyped(null)}
        onKeyDown={onKeyDown}
      />
      {found.length > 0 && (
        <ul
          id={listId}
          role="listbox"
          className="absolute inset-x-0 top-full z-20 mt-1 overflow-hidden rounded-md border border-border bg-surface-1 py-1 shadow-lg"
        >
          {found.map((place, index) => (
            <li
              key={`${place.latitude},${place.longitude}`}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={index === active}
              onPointerEnter={() => setActive(index)}
              // The field keeps the focus, or the list would close too early.
              onPointerDown={(event) => event.preventDefault()}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => choose(place)}
              className={cn(
                "cursor-pointer px-3 py-2 text-sm",
                index === active && "bg-surface-2",
              )}
            >
              <span className="block truncate">
                {place.address ?? place.city}
              </span>
              <span className="block truncate text-xs text-text-secondary">
                {[place.area, place.address && place.city]
                  .filter(Boolean)
                  .join(", ")}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
