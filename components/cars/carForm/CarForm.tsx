"use client";

import { useWatch } from "react-hook-form";
import { X } from "lucide-react";
import { CarRecords } from "@/components/cars/records/CarRecords";
import { Button } from "@/components/ui/Button";
import { useCarForm } from "@/hooks/useCarForm";
import type { Car } from "@/services/cars/cars.service";
import { CarPhotos } from "./CarPhotos";
import { DetailFields } from "./DetailFields";
import { MainFields } from "./MainFields";
import { PublicSwitch } from "./PublicSwitch";
import { StoryFields } from "./StoryFields";

interface CarFormProps {
  /** The car to edit. Without it the form adds a new one. */
  car?: Car;
  garageId?: string;
  onClose: () => void;
  onSaved: () => void;
}

/** Adds or edits a car on one screen that covers the whole page. */
export function CarForm({ car, garageId, onClose, onSaved }: CarFormProps) {
  const { control, register, setValue, photos, save, isSaving } = useCarForm({
    car,
    garageId,
    onSaved,
  });
  const bodyType = useWatch({ control, name: "bodyType" });

  return (
    <div
      role="dialog"
      aria-modal
      aria-labelledby="car-form-title"
      className="fixed inset-0 z-[60] bg-background"
    >
      <form onSubmit={save} noValidate className="flex h-full flex-col">
        <header className="flex items-center justify-between border-b border-border bg-card px-4 py-3">
          <h1 id="car-form-title" className="text-lg font-bold text-text-primary">
            {car ? "ავტომობილის რედაქტირება" : "ავტომობილის დამატება"}
          </h1>
          <Button variant="ghost" onClick={onClose} type="button" aria-label="დახურვა">
            <X size={20} />
          </Button>
        </header>

        <div className="flex-1 overflow-y-auto overscroll-contain">
          <div className="mx-auto grid max-w-7xl gap-4 p-4 lg:grid-cols-[300px_minmax(0,1fr)]">
            <aside className="space-y-4">
              <CarPhotos photos={photos} bodyType={bodyType} />
              {car && <CarRecords carId={car.id} />}
            </aside>
            <div className="space-y-3">
              <MainFields control={control} setValue={setValue} />
              <DetailFields control={control} />
              <StoryFields control={control} register={register} />
            </div>
          </div>
        </div>

        <footer className="border-t border-border bg-card px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <PublicSwitch control={control} />
            {/* Saving earlier would leave out the photos still on their way. */}
            <Button type="submit" isLoading={isSaving || photos.isUploading}>
              {car ? "შენახვა" : "გარაჟში დამატება"}
            </Button>
          </div>
        </footer>
      </form>
    </div>
  );
}
