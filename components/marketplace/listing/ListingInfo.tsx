import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import type { ListingDetails } from "@/types/listing.types";
import { carFacts } from "./carFacts";
import { ContactSellerButton } from "./ContactSellerButton";
import { formatPrice } from "./formatPrice";
import { ListingPlace } from "./ListingPlace";
import { ListingSeller } from "./ListingSeller";
import { SoldBadge } from "./SoldBadge";

interface ListingInfoProps {
  listing: ListingDetails;
  isOwner: boolean;
  onEdit: () => void;
  onSold: () => void;
  onDelete: () => void;
}

/** Everything a buyer asks first, beside the photo. */
export function ListingInfo(props: ListingInfoProps) {
  const { listing, isOwner, onEdit, onSold, onDelete } = props;
  const { title, location, place, description, user } = listing;
  const isSold = listing.status === "SOLD";
  // The title usually has the make, the model and the year already.
  const facts = carFacts(listing.car).filter(
    ({ value }) => !title.includes(value),
  );

  return (
    <div
      // Beside everything in the other column, however much there is.
      className="flex min-w-0 flex-col gap-5 rounded-md bg-surface-2/60 p-4 @xl:col-start-2 @xl:row-span-3 @xl:row-start-1 @xl:self-start"
    >
      <div>
        {/* Leaves room for the button that closes the listing. */}
        <h2 className="text-lg font-bold break-words @xl:pr-8">{title}</h2>
        <p className="text-2xl font-bold">{formatPrice(listing)}</p>
        {isSold && <SoldBadge />}
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
        {facts.map(({ label, value }) => (
          <div key={label} className="min-w-0">
            <dt className="text-text-secondary">{label}</dt>
            <dd className="font-medium break-words">{value}</dd>
          </div>
        ))}
      </dl>

      {description && (
        <p className="thin-scrollbar text-sm break-words whitespace-pre-line text-text-secondary @xl:max-h-40 @xl:overflow-y-auto">
          {description}
        </p>
      )}

      <ListingPlace city={location} place={place} />

      <ListingSeller user={user} />
      {!isSold && !isOwner && <ContactSellerButton sellerId={user.id} />}
      {isOwner && (
        <div className="flex items-center gap-2">
          <IconButton icon={Pencil} label="შეცვლა" onClick={onEdit} />
          <IconButton icon={Trash2} label="წაშლა" onClick={onDelete} />
          {!isSold && (
            <Button className="ml-auto" onClick={onSold}>
              გაყიდულია
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
