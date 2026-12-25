import { useState } from "react";
import { Loader2 } from "lucide-react";
import { CarPhotos } from "@/components/cars/CarPhotos";
import { CarHistory } from "@/components/cars/records/CarHistory";
import { EditListingPanel } from "@/components/marketplace/EditListingPanel";
import { InspectionReport } from "@/components/marketplace/inspection/InspectionReport";
import { PageHeader } from "@/components/ui/PageHeader";
import { UserAvatarItem } from "@/components/ui/UserAvatarItem";
import { usePresence } from "@/context/PresenceContext";
import { marketplaceService } from "@/services/marketplace.service";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/userSlice";
import type { ListingDetails } from "@/types/listing.types";
import { CarSpecs } from "./CarSpecs";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { ListingPriceCard } from "./ListingPriceCard";
import { useListing } from "./useListing";

const CONFIRM_TEXT = {
  sold: {
    heading: "მანქანა გაიყიდა",
    message: "განცხადება მარკეტიდან მოიხსნება.",
    confirmLabel: "გაყიდულია",
  },
  delete: {
    heading: "განცხადების წაშლა",
    message: "განცხადება სამუდამოდ წაიშლება. მანქანა გარაჟში დარჩება.",
    confirmLabel: "წაშლა",
    danger: true,
  },
};

interface ListingViewProps {
  id: string;
  /** The owner edited it or marked it as sold. */
  onChange?: (changes: Partial<ListingDetails>) => void;
  onRemoved: () => void;
  /** Shows the title and a way back. The market has its own heading. */
  onBack?: () => void;
}

/** Everything about one listing: on its own page and opened inside the market. */
export function ListingView(props: ListingViewProps) {
  const { id, onChange, onRemoved, onBack } = props;
  const currentUser = useAppSelector(selectCurrentUser);
  const { isUserOnline } = usePresence();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const { listing, loadError, merge, asking, ask, confirm, working, error } =
    useListing(id, { onChange, onRemoved });

  if (loadError)
    return <p className="py-20 text-center text-sm text-error">{loadError}</p>;
  if (!listing)
    return (
      // Tall, so that the market can scroll to it before it has loaded.
      <div className="flex min-h-screen justify-center py-20">
        <Loader2 className="animate-spin" aria-label="იტვირთება" />
      </div>
    );

  const { car } = listing;
  const inspection = listing.vehicleInspections?.[0];
  const isOwner = currentUser?.id === listing.userId;

  return (
    // The width of the market's list, not of the window, decides the columns.
    <div className="@container flex flex-col gap-6">
      {onBack && <PageHeader title={listing.title} onBack={onBack} />}
      <div className="grid items-start gap-6 @2xl:grid-cols-[minmax(0,1fr)_240px] @4xl:grid-cols-[minmax(0,1fr)_300px]">
        <CarPhotos car={car} alt={listing.title} />
        <div className="space-y-4">
          <ListingPriceCard
            listing={listing}
            isOwner={isOwner}
            onEdit={() => setIsEditOpen(true)}
            onSold={() => ask("sold")}
            onDelete={() => ask("delete")}
          />
          <UserAvatarItem
            user={listing.user}
            variant="card"
            isOnline={isUserOnline(listing.user.id)}
          />
        </div>
      </div>

      <CarSpecs car={car} description={listing.description} />
      {/* A hidden car's history is closed to buyers, even while it is for sale. */}
      {car && (car.isPublic || isOwner) && (
        <CarHistory
          carId={car.id}
          carMileage={car.mileage}
          ownerId={listing.userId}
        />
      )}
      {inspection && <InspectionReport inspection={inspection} />}

      <EditListingPanel
        listing={listing}
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        onSave={(updated) => {
          merge(updated);
          setIsEditOpen(false);
        }}
        updateFn={(listingId, data) =>
          marketplaceService.updateListing(listingId, data)
        }
      />
      <ConfirmModal
        isOpen={asking !== null}
        {...CONFIRM_TEXT[asking ?? "sold"]}
        subject={listing.title}
        error={error}
        loading={working}
        onConfirm={confirm}
        onCancel={() => ask(null)}
      />
    </div>
  );
}
