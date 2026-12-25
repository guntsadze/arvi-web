import type { UseFormRegister } from "react-hook-form";
import { DateInput } from "@/components/ui/DateInput";
import { Input } from "@/components/ui/Input";
import type { RecordFormValues } from "@/types/carRecord.types";

const MAX_KM = 9_999_999;

/** What only a service visit has. */
export function ServiceFields({
  register,
}: {
  register: UseFormRegister<RecordFormValues>;
}) {
  const mileage = { type: "number", min: 0, max: MAX_KM } as const;

  return (
    <>
      <Input label="გარბენი (კმ)" {...mileage} {...register("mileage")} />
      <Input label="ადგილი" {...register("location")} />
      <fieldset className="col-span-full grid grid-cols-2 gap-3 border-t border-border pt-3">
        <legend className="sr-only">შემდეგი სერვისი</legend>
        <Input
          label="შემდეგი სერვისი (კმ)"
          {...mileage}
          {...register("nextMileage")}
        />
        <DateInput label="შემდეგი თარიღი" {...register("nextDate")} />
      </fieldset>
    </>
  );
}
