import type { UseFormRegister } from "react-hook-form";
import { Input } from "@/components/ui/Input";
import type { RecordFormValues } from "@/types/carRecord.types";

/** What only a modification has. */
export function ModificationFields({
  register,
}: {
  register: UseFormRegister<RecordFormValues>;
}) {
  return (
    <>
      <Input label="ბრენდი" {...register("brand")} />
      <Input
        label="მომატებული ცხ.ძ."
        type="number"
        min={-9999}
        max={9999}
        {...register("hpGain")}
      />
    </>
  );
}
