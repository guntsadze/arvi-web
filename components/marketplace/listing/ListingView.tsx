import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { CarPhotos } from "@/components/cars/CarPhotos";
import { CarRecordTabs } from "@/components/cars/records/CarRecordTabs";
import { OpenCarSkeleton } from "@/components/loaders/CarSkeletons";
import { EditListingPanel } from "@/components/marketplace/EditListingPanel";
import { hasAnswers } from "@/components/marketplace/inspection/inspectionValues";
import { InspectionReport } from "@/components/marketplace/inspection/InspectionReport";
import { Button } from "@/components/ui/Button";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { marketplaceService } from "@/services/marketplace.service";
import { useAppSelector } from "@/store/hooks";
import { selectCurrentUser } from "@/store/slices/userSlice";
import type { ListingDetails } from "@/types/listing.types";
import { ListingInfo } from "./ListingInfo";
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
  /** Shows a way back. The market has its own button to close it. */
  onBack?: () => void;
}

/** Everything about one listing: on its own page and opened inside the market. */
export function ListingView(props: ListingViewProps) {
  const { id, onChange, onRemoved, onBack } = props;
  const currentUser = useAppSelector(selectCurrentUser);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const { listing, loadError, merge, asking, ask, confirm, working, error } =
    useListing(id, { onChange, onRemoved });

  if (loadError)
    return <p className="py-20 text-center text-sm text-error">{loadError}</p>;
  if (!listing)
    return (
      // Tall, so that the market can scroll to it before it has loaded.
      <OpenCarSkeleton className="min-h-screen" />
    );

  const { car } = listing;
  const inspection = listing.vehicleInspections?.[0];
  const isOwner = currentUser?.id === listing.userId;

  return (
    // The width of the market's list, not of the window, decides the columns.
    <div className="@container flex flex-col gap-6">
      {onBack && (
        <Button variant="ghost" className="self-start" onClick={onBack}>
          <ArrowLeft size={18} />
          მარკეტი
        </Button>
      )}
      <div className="grid gap-6 @xl:grid-cols-[minmax(0,17fr)_minmax(15rem,10fr)] @xl:grid-rows-[auto_1fr]">
        <CarPhotos car={car} alt={listing.title} />
        <ListingInfo
          listing={listing}
          isOwner={isOwner}
          onEdit={() => setIsEditOpen(true)}
          onSold={() => ask("sold")}
          onDelete={() => ask("delete")}
        />
        {/* A hidden car's history is closed to buyers, even while it is for sale. */}
        {car && (car.isPublic || isOwner) && (
          <CarRecordTabs
            carId={car.id}
            carMileage={car.mileage}
            ownerId={listing.userId}
          />
        )}
      </div>
      {inspection && hasAnswers(inspection) && (
        <InspectionReport inspection={inspection} />
      )}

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
