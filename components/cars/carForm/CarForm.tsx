import { useWatch } from "react-hook-form";
import { CarRecords } from "@/components/cars/records/CarRecords";
import { Button } from "@/components/ui/Button";
import { SidePanel } from "@/components/ui/SidePanel";
import { useCarForm } from "@/hooks/useCarForm";
import type { Car } from "@/services/cars/cars.service";
import { CarFields } from "./CarFields";
import { CarPhotos } from "./CarPhotos";
import { PublicSwitch } from "./PublicSwitch";

interface CarFormProps {
  /** The car to edit. Without it the form adds a new one. */
  car?: Car;
  garageId?: string;
  onClose: () => void;
  onSaved: () => void;
}

/** Adds or edits a car in a panel over the right side of the page. */
export function CarForm({ car, garageId, onClose, onSaved }: CarFormProps) {
  const form = useCarForm({ car, garageId, onSaved });
  const { control, register, setValue, photos, save, isSaving } = form;
  const bodyType = useWatch({ control, name: "bodyType" });

  // A click beside the panel closes it, and that is easy to do by accident.
  const close = () => {
    if (form.hasChanges && !confirm("დავხუროთ შენახვის გარეშე?")) return;
    onClose();
  };

  return (
    <SidePanel
      title={car ? `${car.make} ${car.model}` : "ავტომობილის დამატება"}
      onClose={close}
      // A car to edit has been loaded in the same panel.
      isInPlace={!!car}
    >
      <form onSubmit={save} noValidate className="flex flex-1 flex-col gap-4">
        <CarPhotos photos={photos} bodyType={bodyType} />
        {car && <CarRecords car={car} />}
        <CarFields control={control} register={register} setValue={setValue} />

        <footer className="sticky -bottom-5 z-10 -mx-5 mt-auto -mb-5 flex items-center justify-between gap-4 bg-card px-5 py-4">
          <PublicSwitch control={control} />
          {/* Saving earlier would leave out the photos still on their way. */}
          <Button type="submit" isLoading={isSaving || photos.isUploading}>
            {car ? "შენახვა" : "გარაჟში დამატება"}
          </Button>
        </footer>
      </form>
    </SidePanel>
  );
}
