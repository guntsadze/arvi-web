import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import {
  MAINTENANCE,
  MODIFICATIONS,
  type RecordKind,
} from "@/components/cars/records/recordKinds";
import { CONFIRM_TEXTS } from "@/components/marketplace/listing/confirmTexts";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import type { Car } from "@/types/car.types";
import { AddRecordPanel } from "./AddRecordPanel";
import { carTitle } from "./carTitle";
import { Gearbox } from "./Gearbox";
import { useMarkAsSold } from "./useMarkAsSold";

export interface CarOwnerActions {
  onEditCar: (car: Car) => void;
  onSellCar: (car: Car) => void;
}

interface CarActionsProps {
  car: Car;
  owner: CarOwnerActions;
  onOpenListing: (id: string) => void;
  /** Its listing was marked as sold. */
  onChanged: () => void;
}

/** Everything the owner does with the car in the middle, and its windows. */
export function CarActions(props: CarActionsProps) {
  const { car, owner, onOpenListing, onChanged } = props;
  const [recordKind, setRecordKind] = useState<RecordKind | null>(null);
  const listingId = car.listings?.[0]?.id;
  const sold = useMarkAsSold(onChanged);

  const saleGears = listingId
    ? [
        { label: "გაყიდულია", onClick: sold.ask },
        { label: "განცხადება", onClick: () => onOpenListing(listingId) },
      ]
    : [{ label: "გაყიდვა", onClick: () => owner.onSellCar(car) }];

  return (
    <>
      {/* In the corner of the middle photo, whose width Carousel decides. */}
      <div className="absolute right-[12%] bottom-3 z-10 mr-3 md:right-[24%]">
        <Gearbox
          gears={[
            ...saleGears,
            { label: "შეცვლა", onClick: () => owner.onEditCar(car) },
            { label: "სერვისი", onClick: () => setRecordKind(MAINTENANCE) },
            {
              label: "მოდიფიკაცია",
              onClick: () => setRecordKind(MODIFICATIONS),
            },
          ]}
        />
      </div>

      <AnimatePresence>
        {recordKind && (
          <AddRecordPanel
            car={car}
            kind={recordKind}
            onClose={() => setRecordKind(null)}
          />
        )}
      </AnimatePresence>
      <ConfirmModal
        isOpen={sold.isAsking}
        {...CONFIRM_TEXTS.sold}
        subject={carTitle(car)}
        error={sold.error}
        loading={sold.working}
        onConfirm={() => listingId && sold.confirm(listingId)}
        onCancel={sold.cancel}
      />
    </>
  );
}
