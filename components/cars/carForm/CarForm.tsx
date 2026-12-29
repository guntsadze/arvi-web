import { CarRecords } from "@/components/cars/records/CarRecords";
import { Button } from "@/components/ui/Button";
import { LargeWindow } from "@/components/ui/LargeWindow";
import { useCarForm } from "@/hooks/useCarForm";
import type { Car } from "@/services/cars/cars.service";
import { BodyPicker } from "./BodyPicker";
import { BuildFields } from "./BuildFields";
import { CAR_FORM_COLUMNS } from "./carFormColumns";
import { CarPhotos } from "./CarPhotos";
import { MainFields } from "./MainFields";
import { MoreFields } from "./MoreFields";
import { PublicSwitch } from "./PublicSwitch";

interface CarFormProps {
  /** The car to edit. Without it the form adds a new one. */
  car?: Car;
  garageId?: string;
  onClose: () => void;
  onSaved: () => void;
}

/** Adds or edits a car: the car in the middle, the fields around it. */
export function CarForm({ car, garageId, onClose, onSaved }: CarFormProps) {
  const form = useCarForm({ car, garageId, onSaved });
  const { control, register, setValue, photos, save, isSaving } = form;

  // A click beside the window closes it, and that is easy to do by accident.
  const close = () => {
    if (form.hasChanges && !confirm("დავხუროთ შენახვის გარეშე?")) return;
    onClose();
  };

  return (
    <LargeWindow
      title={car ? `${car.make} ${car.model}` : "ავტომობილის დამატება"}
      onClose={close}
      className="max-w-6xl"
      // A car to edit has been loaded in the same window.
      isInPlace={!!car}
    >
      <form onSubmit={save} noValidate className="@container px-6 pb-5">
        <div className={CAR_FORM_COLUMNS}>
          <MainFields control={control} setValue={setValue} />
          <div className="order-first min-w-0 space-y-4 @3xl:order-none">
            <BodyPicker control={control} />
            <CarPhotos photos={photos} />
          </div>
          <BuildFields control={control} />
        </div>
        <MoreFields control={control} register={register} />

        <footer className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <PublicSwitch control={control} />
          {car && <CarRecords car={car} />}
          {/* Saving earlier would leave out the photos still on their way. */}
          <Button type="submit" isLoading={isSaving || photos.isUploading}>
            {car ? "შენახვა" : "გარაჟში დამატება"}
          </Button>
        </footer>
      </form>
    </LargeWindow>
  );
}
