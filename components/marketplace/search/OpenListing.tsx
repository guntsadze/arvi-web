import { ListingView } from "@/components/marketplace/listing/ListingView";
import { Unfolded } from "@/components/ui/Unfolded";
import type { ListingDetails } from "@/types/listing.types";

interface OpenListingProps {
  id: string;
  /** Unknown for a listing that the filters leave out. */
  title?: string;
  className?: string;
  onClose: () => void;
  onChange: (changes: Partial<ListingDetails>) => void;
  onRemoved: () => void;
}

/** A listing unfolded across the whole width of the list, under its own row. */
export function OpenListing(props: OpenListingProps) {
  const { id, title = "განცხადება", className, onClose, ...changes } = props;

  return (
    <Unfolded title={title} className={className} onClose={onClose}>
      <ListingView id={id} {...changes} />
    </Unfolded>
  );
}
