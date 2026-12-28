import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  toCarInput,
  toFormValues,
} from "@/components/cars/carForm/carFormValues";
import { useMediaUpload } from "@/hooks/useMediaUpload";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { carsService, type Car } from "@/services/cars/cars.service";
import type { CarFormValues } from "@/types/carForm.types";

interface UseCarFormOptions {
  /** The car being edited, with its whole gallery. Missing for a new car. */
  car?: Car;
  /** Where a new car goes. The API picks the default garage without it. */
  garageId?: string;
  onSaved: () => void;
}

/** The first photo is saved as the cover, so the current cover has to come first. */
function photosCoverFirst(car?: Car) {
  const isCover = (photo: { id: string }) => photo.id === car?.coverPhotoId;
  return (car?.photos ?? []).toSorted(
    (a, b) => Number(isCover(b)) - Number(isCover(a)),
  );
}

/** Fields, photos and saving of the car form, for a new car and for an edit. */
export function useCarForm({ car, garageId, onSaved }: UseCarFormOptions) {
  const { control, register, setValue, handleSubmit, formState } =
    useForm<CarFormValues>({ defaultValues: toFormValues(car) });
  const photos = useMediaUpload("cars", photosCoverFirst(car));

  const saveCar = (values: CarFormValues) => {
    const input = {
      ...toCarInput(values, car),
      mediaIds: photos.mediaIds,
      coverMediaId: photos.mediaIds[0],
    };
    if (!car) return carsService.create({ ...input, garageId });

    const removedMediaIds = (car.photos ?? [])
      .map((photo) => photo.id)
      .filter((id) => !photos.mediaIds.includes(id));
    return carsService.update(car.id, { ...input, removedMediaIds });
  };

  const save = handleSubmit(async (values) => {
    try {
      await saveCar(values);
      onSaved();
    } catch (error) {
      toast.error(getApiErrorMessage(error, "ავტომობილი ვერ შეინახა"));
    }
  });

  const savedPhotos = photosCoverFirst(car).map((photo) => photo.id);
  const photosChanged =
    photos.isUploading || photos.mediaIds.join() !== savedPhotos.join();

  return {
    hasChanges: formState.isDirty || photosChanged,
    control,
    register,
    setValue,
    photos,
    save,
    isSaving: formState.isSubmitting,
  };
}
