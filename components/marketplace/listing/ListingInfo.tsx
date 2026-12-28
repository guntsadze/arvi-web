import { MapPin, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { ListingDetails } from "@/types/listing.types";
import { carFacts } from "./carFacts";
import { ContactSellerButton } from "./ContactSellerButton";
import { formatPrice } from "./formatPrice";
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
  const { title, location, description, user } = listing;
  const isSold = listing.status === "SOLD";
  // The title usually has the make, the model and the year already.
  const facts = carFacts(listing.car).filter(
    ({ value }) => !title.includes(value),
  );

  return (
    <div className="flex min-w-0 flex-col gap-5">
      <div className="space-y-1">
        {/* Leaves room for the button that closes the listing. */}
        <h2 className="text-xl font-bold break-words @xl:pr-10">{title}</h2>
        <p className="text-2xl font-bold">{formatPrice(listing)}</p>
        {location && (
          <p className="flex items-center gap-1.5 text-sm text-text-secondary">
            <MapPin size={15} />
            {location}
          </p>
        )}
        {isSold && <SoldBadge />}
      </div>

      <dl className="space-y-2 text-sm">
        {facts.map(({ label, value }) => (
          <div key={label} className="flex justify-between gap-4">
            <dt className="text-text-secondary">{label}</dt>
            <dd className="min-w-0 text-right font-medium break-words">
              {value}
            </dd>
          </div>
        ))}
      </dl>

      {description && (
        <p className="thin-scrollbar text-sm break-words whitespace-pre-line text-text-secondary @xl:max-h-40 @xl:overflow-y-auto">
          {description}
        </p>
      )}

      <div className="mt-auto space-y-3">
        <ListingSeller user={user} />
        {!isSold && !isOwner && <ContactSellerButton sellerId={user.id} />}
        {!isSold && isOwner && (
          <Button size="lg" className="w-full" onClick={onSold}>
            გაყიდულია
          </Button>
        )}
        {isOwner && (
          <div className="flex gap-2">
            <Button variant="secondary" className="flex-1" onClick={onEdit}>
              <Pencil size={15} />
              შეცვლა
            </Button>
            <Button variant="secondary" className="flex-1" onClick={onDelete}>
              <Trash2 size={15} />
              წაშლა
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
