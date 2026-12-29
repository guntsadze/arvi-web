import { useState, type ReactNode } from "react";
import { coverFirst } from "@/components/cars/coverFirst";
import { useUnlistedItem } from "@/hooks/useUnlistedItem";
import { cn } from "@/lib/utils";
import { carsService } from "@/services/cars/cars.service";
import type { Car } from "@/types/car.types";
import { SaleTag } from "../SaleTag";
import { CarBack } from "./CarBack";
import { CarPhotoLink } from "./CarPhotoLink";
import { ChosenPhoto } from "./ChosenPhoto";

interface CarCardProps {
  car: Car;
  /** In the middle of the garage, not small at its side. */
  isMiddle: boolean;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onOpenListing: (id: string) => void;
}

/** A car as a card: the photo in front, everything about the car on the back. */
export function CarCard(props: CarCardProps) {
  const { car, isMiddle, isOpen, onOpen, onClose, onOpenListing } = props;
  const listing = car.listings?.[0];
  // Asked again each time it opens: something may have been added since.
  const { item: details, error } = useUnlistedItem(
    isOpen ? car.id : null,
    (id) => carsService.getCarDetails(id),
    "მანქანა ვერ ჩაიტვირთა",
  );
  // The photo picked on the back. It shows in front in place of the cover.
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);
  const photos = coverFirst(details);

  return (
    <div className="relative h-full perspective-distant">
      <Side isBack={false} isHidden={isOpen}>
        {photoIndex !== null && photos[photoIndex] ? (
          <ChosenPhoto
            photos={photos}
            index={photoIndex}
            onChange={setPhotoIndex}
            alt={`${car.make} ${car.model}`}
            onBack={onOpen}
          />
        ) : (
          <>
            <CarPhotoLink car={car} isMiddle={isMiddle} onOpen={onOpen} />
            {listing && (
              <SaleTag
                listing={listing}
                onOpen={() => onOpenListing(listing.id)}
              />
            )}
          </>
        )}
      </Side>
      <Side isBack isHidden={!isOpen}>
        <CarBack
          car={car}
          details={details}
          error={error}
          isOpen={isOpen}
          onPhoto={(index) => {
            setPhotoIndex(index);
            onClose();
          }}
          onClose={() => {
            setPhotoIndex(null);
            onClose();
          }}
        />
      </Side>
    </div>
  );
}

interface SideProps {
  isBack: boolean;
  isHidden: boolean;
  children: ReactNode;
}

/** Both sides turn the same way round, and each shows only from its front. */
const Side = ({ isBack, isHidden, children }: SideProps) => (
  <div
    inert={isHidden}
    className={cn(
      "absolute inset-0 overflow-hidden rounded-lg transition-transform duration-500 backface-hidden motion-reduce:transition-none",
      isHidden && (isBack ? "-rotate-y-180" : "rotate-y-180"),
    )}
  >
    {children}
  </div>
);
