import { useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ListingSummary } from "@/types/listing.types";
import { SidebarListing } from "./SidebarListing";

interface SidebarListingsProps {
  listings: ListingSummary[];
  loading: boolean;
  /** The visitor goes to the market, so a phone's menu has to close. */
  onLeave: () => void;
}

/** The newest listings in the side menu. One unfolds at a time. */
export function SidebarListings(props: SidebarListingsProps) {
  const { listings, loading, onLeave } = props;
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <>
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border/40 bg-surface-1 px-4 py-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-text-secondary">
          ბოლოს დამატებული
        </span>
        <Link
          href="/marketplace"
          onClick={onLeave}
          aria-label="მარკეტი"
          className="border border-border text-text-secondary transition-colors hover:border-accent hover:text-accent"
        >
          <ChevronRight size={12} />
        </Link>
      </div>

      {loading && <LoadingRows />}
      {!loading && listings.length === 0 && (
        <p className="m-3 border border-dashed border-border p-4 text-center text-[11px] text-text-secondary">
          განცხადება არ არის
        </p>
      )}
      <ul className="py-1">
        {listings.map((listing) => (
          <SidebarListing
            key={listing.id}
            listing={listing}
            isOpen={listing.id === openId}
            onToggle={() =>
              setOpenId(listing.id === openId ? null : listing.id)
            }
            onLeave={onLeave}
          />
        ))}
      </ul>
    </>
  );
}

function LoadingRows() {
  return (
    <div className="animate-pulse space-y-3 p-4">
      {[1, 2, 3].map((row) => (
        <div key={row} className="flex gap-3">
          <div className="h-10 w-10 shrink-0 bg-surface-2" />
          <div className="flex-1 space-y-1.5">
            <div className="h-3 w-3/4 bg-surface-2" />
            <div className="h-2.5 w-1/2 bg-surface-2" />
          </div>
        </div>
      ))}
    </div>
  );
}
