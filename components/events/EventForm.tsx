import { useState } from "react";
import { useForm } from "react-hook-form";
import { PhotoPicker } from "@/components/cars/records/PhotoPicker";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select, toSelectOptions } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { CITIES, EVENT_TYPES } from "@/constants/eventOptions";
import { useMediaUpload } from "@/hooks/useMediaUpload";
import { getApiErrorMessage } from "@/lib/getApiErrorMessage";
import { eventsService } from "@/services/events.service";
import type { CarEvent, EventFormValues } from "@/types/event.types";
import { toEventFormValues, toEventInput } from "./eventFormValues";

interface EventFormProps {
  /** The event to edit. Without it the form adds a new one. */
  event?: CarEvent;
  onSaved: (event: CarEvent) => void;
}

export function EventForm({ event, onSaved }: EventFormProps) {
  const { register, handleSubmit, formState } = useForm<EventFormValues>({
    defaultValues: toEventFormValues(event),
  });
  const { errors, isSubmitting } = formState;
  const photos = useMediaUpload("events", event?.media);
  const [error, setError] = useState<string | null>(null);

  const save = handleSubmit(async (values) => {
    setError(null);
    const input = toEventInput(values, photos.mediaIds);
    try {
      onSaved(
        event
          ? await eventsService.change(event.id, input)
          : await eventsService.add(input),
      );
    } catch (err) {
      setError(getApiErrorMessage(err, "ივენთი ვერ შეინახა"));
    }
  });

  return (
    <form onSubmit={save} noValidate className="space-y-4">
      <Input
        label="დასახელება"
        maxLength={120}
        error={errors.title?.message}
        {...register("title", {
          validate: (title) => !!title.trim() || "ჩაწერე დასახელება",
        })}
      />
      <div className="grid grid-cols-2 gap-3">
        <Select label="ტიპი" options={EVENT_TYPES} {...register("type")} />
        <Select
          label="ქალაქი"
          placeholder="აირჩიე"
          options={toSelectOptions(CITIES)}
          error={errors.location?.message}
          {...register("location", { required: "აირჩიე ქალაქი" })}
        />
      </div>
      <Input label="მისამართი" maxLength={200} {...register("address")} />
      <div className="grid gap-3 sm:grid-cols-2">
        <Input
          label="დაწყება"
          type="datetime-local"
          error={errors.startDate?.message}
          {...register("startDate", { required: "აირჩიე დრო" })}
        />
        <Input
          label="დასასრული"
          type="datetime-local"
          error={errors.endDate?.message}
          {...register("endDate", {
            validate: (end, { startDate }) =>
              !end || end > startDate || "დაწყებაზე გვიან უნდა იყოს",
          })}
        />
      </div>
      <Input
        label="ადგილების რაოდენობა"
        inputMode="numeric"
        error={errors.maxAttendees?.message}
        {...register("maxAttendees", {
          pattern: { value: /^[1-9]\d{0,5}$/, message: "ჩაწერე რიცხვი" },
        })}
      />
      <Textarea label="აღწერა" maxLength={5000} {...register("description")} />
      <PhotoPicker label="ფოტოები" photos={photos} />

      {error && <p className="text-sm text-error">{error}</p>}
      {/* Saving earlier would leave out the photos still on their way. */}
      <Button
        type="submit"
        isLoading={isSubmitting || photos.isUploading}
        className="w-full"
      >
        {event ? "შენახვა" : "დამატება"}
      </Button>
    </form>
  );
}
