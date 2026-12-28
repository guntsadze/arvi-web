import { Fragment, useEffect, useRef, useState } from "react";
import { useOpenItem } from "@/hooks/useOpenItem";
import { useUnlistedItem } from "@/hooks/useUnlistedItem";
import { marketplaceService } from "@/services/marketplace.service";
import type { ListingDetails, ListingSummary } from "@/types/listing.types";
import { ListingTile } from "./ListingTile";
import { OpenListing } from "./OpenListing";

interface ListingGridProps {
  listings: ListingSummary[];
  loading: boolean;
}

/** The found listings. A click unfolds one in place, and one is open at a time. */
export function ListingGrid({ listings, loading }: ListingGridProps) {
  const { openId, open, close } = useOpenItem("listing");
  const isUnlisted = !loading && !listings.some(({ id }) => id === openId);
  const unlisted = useUnlistedItem<ListingSummary>(
    isUnlisted ? openId : null,
    (id) => marketplaceService.getListingById(id),
    "განცხადება ვერ ჩაიტვირთა",
  );
  // First while it is open; once closed, only what was searched for remains.
  const shown =
    unlisted.item?.id === openId && unlisted.item
      ? [unlisted.item, ...listings.filter(({ id }) => id !== openId)]
      : listings;
  const grid = useRef<HTMLDivElement>(null);
  const lastOpenId = useRef(openId);
  // What the owner did in an open listing, so its tile tells the same.
  const [changes, setChanges] = useState<
    Record<string, Partial<ListingDetails>>
  >({});
  const [removedIds, setRemovedIds] = useState<string[]>([]);

  // Folding a tall listing moves the page; bring its tile back into view.
  useEffect(() => {
    if (!openId && lastOpenId.current) {
      grid.current
        ?.querySelector(`[data-listing="${lastOpenId.current}"]`)
        ?.scrollIntoView({ block: "nearest" });
    }
    lastOpenId.current = openId;
  }, [openId]);

  return (
    // Dense: the open one goes under its row, and the tiles after it still
    // fill that row up.
    <div
      ref={grid}
      className="grid grid-flow-row-dense grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-6"
    >
      {unlisted.error && (
        <p className="col-span-full text-sm text-error">{unlisted.error}</p>
      )}
      {shown
        .filter(({ id }) => !removedIds.includes(id))
        .map((found) => {
          const listing = { ...found, ...changes[found.id] };
          const { id } = listing;
          const isOpen = id === openId;
          return (
            <Fragment key={id}>
              <ListingTile
                listing={listing}
                isOpen={isOpen}
                onToggle={() => (isOpen ? close() : open(id))}
              />
              {isOpen && (
                <OpenListing
                  id={id}
                  title={listing.title}
                  onClose={close}
                  onChange={(change) =>
                    setChanges((all) => ({
                      ...all,
                      [id]: { ...all[id], ...change },
                    }))
                  }
                  onRemoved={() => {
                    setRemovedIds((ids) => [...ids, id]);
                    close();
                  }}
                />
              )}
            </Fragment>
          );
        })}
    </div>
  );
}
