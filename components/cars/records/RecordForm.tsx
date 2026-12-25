import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { DateInput } from "@/components/ui/DateInput";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { useMediaUpload } from "@/hooks/useMediaUpload";
import type {
  CarRecord,
  RecordFiles,
  RecordFormValues,
} from "@/types/carRecord.types";
import { ModificationFields } from "./ModificationFields";
import { PhotoPicker } from "./PhotoPicker";
import { toRecordFormValues, today } from "./recordFormValues";
import { MAINTENANCE, typeLabel, type RecordKind } from "./recordKinds";
import { ServiceFields } from "./ServiceFields";

interface RecordFormProps {
  kind: RecordKind;
  /** The record to edit. Without it the form adds a new one. */
  record?: CarRecord;
  onSave: (values: RecordFormValues, files: RecordFiles) => Promise<unknown>;
}

/** Adds or edits one modification or service visit. */
export function RecordForm({ kind, record, onSave }: RecordFormProps) {
  const isService = kind === MAINTENANCE;
  const { register, handleSubmit, formState } = useForm<RecordFormValues>({
    defaultValues: toRecordFormValues(kind.types[0].value, record),
  });
  const photos = useMediaUpload("cars", record?.media);
  const receipt = useMediaUpload(
    "cars",
    record?.receipt ? [record.receipt] : [],
  );

  const save = handleSubmit((values) =>
    onSave(
      // An oil change needs no other name than its type.
      { ...values, title: values.title.trim() || typeLabel(kind, values.type) },
      {
        mediaIds: photos.mediaIds,
        receiptMediaId: receipt.mediaIds[0] ?? null,
      },
    ),
  );

  return (
    <form onSubmit={save} className="space-y-4">
      <Select label="ტიპი" options={[...kind.types]} {...register("type")} />
      <Input label="დასახელება" {...register("title")} />

      <div className="grid grid-cols-2 gap-3">
        <DateInput label="თარიღი" max={today()} {...register("date")} />
        <Input
          label="ფასი (₾)"
          type="number"
          min={0}
          step="any"
          {...register("cost")}
        />
        <div className="col-span-full">
          <Input label="ვინ გააკეთა" {...register("doneBy")} />
        </div>
        {isService ? (
          <ServiceFields register={register} />
        ) : (
          <ModificationFields register={register} />
        )}
      </div>

      <Textarea label="აღწერა" rows={3} {...register("description")} />
      <PhotoPicker label="ფოტოები" photos={photos} />
      {isService && <PhotoPicker label="ქვითარი" photos={receipt} single />}

      {/* Saving earlier would leave out the photos still on their way. */}
      <Button
        type="submit"
        isLoading={
          formState.isSubmitting || photos.isUploading || receipt.isUploading
        }
        className="w-full"
      >
        {record ? "შენახვა" : "დამატება"}
      </Button>
    </form>
  );
}
