import {
  useController,
  type Control,
  type FieldPathByValue,
  type RegisterOptions,
} from "react-hook-form";
import { Select, type SelectOption } from "@/components/ui/Select";
import type { CarFormValues } from "@/types/carForm.types";

interface SelectFieldProps {
  control: Control<CarFormValues>;
  name: FieldPathByValue<CarFormValues, string>;
  label: string;
  options: readonly SelectOption[];
  rules?: Pick<RegisterOptions<CarFormValues>, "required">;
  disabled?: boolean;
  onPick?: () => void;
}

const NOT_CHOSEN: SelectOption = { value: "", label: "—" };

/** A dropdown of the car form. */
export function SelectField({
  control,
  name,
  label,
  options,
  rules,
  disabled,
  onPick,
}: SelectFieldProps) {
  const { field, fieldState } = useController({ control, name, rules });

  // Lists arrive late, and an old car may have a value that is no longer in one.
  const isListed = !field.value || options.some((o) => o.value === field.value);
  const current = isListed ? [] : [{ value: field.value, label: field.value }];

  return (
    <Select
      {...field}
      label={label}
      options={[NOT_CHOSEN, ...current, ...options]}
      disabled={disabled}
      error={fieldState.error?.message}
      onChange={(event) => {
        field.onChange(event);
        onPick?.();
      }}
    />
  );
}
