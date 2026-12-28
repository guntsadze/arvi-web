import type {
  Control,
  UseFormRegister,
  UseFormSetValue,
} from "react-hook-form";
import {
  BODY_TYPES,
  CAR_CHARACTER_TAGS,
  DRIVE_TYPES,
} from "@/constants/carOptions";
import type { CarFormValues } from "@/types/carForm.types";
import { BuildFields } from "./BuildFields";
import { FormSection } from "./FormSection";
import { MainFields } from "./MainFields";
import { NumberFields } from "./NumberFields";
import { StoryFields } from "./StoryFields";

interface CarFieldsProps {
  control: Control<CarFormValues>;
  register: UseFormRegister<CarFormValues>;
  setValue: UseFormSetValue<CarFormValues>;
}

type Options = readonly { value: string; label: string }[];

const labelIn = (options: Options, value?: string) =>
  options.find((option) => option.value === value)?.label;

/** All the fields, in four parts that fold away. */
export function CarFields({ control, register, setValue }: CarFieldsProps) {
  return (
    <div className="space-y-1">
      <FormSection
        control={control}
        title="მთავარი"
        startsOpen
        fields={[
          "make",
          "model",
          "year",
          "mileage",
          "fuelType",
          "transmission",
        ]}
        summarize={({ make, model, year }) => [make, model, year]}
      >
        <MainFields control={control} setValue={setValue} />
      </FormSection>
      <FormSection
        control={control}
        title="ძრავა და კაროსერია"
        fields={["engineVolume", "horsepower", "torque"]}
        summarize={(car) => [
          labelIn(BODY_TYPES, car.bodyType),
          labelIn(DRIVE_TYPES, car.driveType),
          car.engineVolume && `${car.engineVolume} ლ`,
          car.engineDescription,
          car.horsepower && `${car.horsepower} ცხ.ძ.`,
          car.torque && `${car.torque} Nm`,
          car.color,
          car.paintCode,
        ]}
      >
        <BuildFields control={control} />
      </FormSection>
      <FormSection
        control={control}
        title="ნომრები"
        fields={["licensePlate"]}
        summarize={({ licensePlate, vin }) => [licensePlate, vin]}
      >
        <NumberFields control={control} />
      </FormSection>
      <FormSection
        control={control}
        title="ხასიათი და ისტორია"
        fields={[]}
        summarize={({ nickname, characterTag, description }) => [
          nickname,
          labelIn(CAR_CHARACTER_TAGS, characterTag),
          description,
        ]}
      >
        <StoryFields control={control} register={register} />
      </FormSection>
    </div>
  );
}
