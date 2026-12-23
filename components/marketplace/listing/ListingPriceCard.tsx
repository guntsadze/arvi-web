import {
  CircleDollarSign,
  Edit3,
  MapPin,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { ContactSellerButton } from "./ContactSellerButton";

interface ListingPriceCardProps {
  listing: {
    userId: string;
    price: number;
    currency: string;
    location?: string;
  };
  isOwner: boolean;
  onEdit: () => void;
  onDelete: () => void;
}

/** The price and place, with editing for the owner and a chat for everyone else. */
export function ListingPriceCard({
  listing,
  isOwner,
  onEdit,
  onDelete,
}: ListingPriceCardProps) {
  return (
    <div className="p-8 rounded-3xl bg-gradient-to-br from-surface-2 to-surface-1 border border-border shadow-xl">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2 text-accent">
          <CircleDollarSign size={20} />
          <span className="text-xs font-mono uppercase font-bold tracking-tighter">
            ფასი
          </span>
        </div>

        {isOwner && (
          <div className="flex items-center gap-1.5">
            <button
              onClick={onEdit}
              title="რედაქტირება"
              className="flex items-center gap-1 px-2.5 py-1.5 border border-border text-text-secondary hover:border-accent hover:text-accent transition-all group"
            >
              <Edit3
                size={10}
                className="group-hover:rotate-12 transition-transform"
              />
              <span className="text-[11px] font-mono uppercase tracking-wider">
                შეცვლა
              </span>
            </button>
            <button
              onClick={onDelete}
              title="წაშლა"
              className="flex items-center gap-1 px-2.5 py-1.5 border border-border text-text-primary hover:border-error/60 hover:text-error transition-all"
            >
              <Trash2 size={10} />
              <span className="text-[11px] font-mono uppercase tracking-wider">
                წაშლა
              </span>
            </button>
          </div>
        )}
      </div>

      <h2 className="text-5xl font-black text-white mb-6">
        {listing.price > 0
          ? `${listing.price.toLocaleString()} ${listing.currency}`
          : "ფასი შეთანხმებით"}
      </h2>

      <div className="space-y-3 mb-8">
        <div className="flex items-center gap-3 text-text-secondary text-sm">
          <MapPin size={16} /> {listing.location || "ქალაქი არ წერია"}
        </div>
        <div className="flex items-center gap-3 text-text-secondary text-sm">
          <ShieldCheck size={16} /> Verified Listing
        </div>
      </div>

      {!isOwner && <ContactSellerButton sellerId={listing.userId} />}
    </div>
  );
}
