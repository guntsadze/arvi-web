import {
  useController,
  type Control,
  type FieldPathByValue,
  type RegisterOptions,
} from "react-hook-form";
import { Input, type InputProps } from "@/components/ui/Input";
import type { CarFormValues } from "@/types/carForm.types";

type TextFieldName = FieldPathByValue<CarFormValues, string>;

interface TextFieldProps extends InputProps {
  control: Control<CarFormValues>;
  name: TextFieldName;
  rules?: Pick<
    RegisterOptions<CarFormValues, TextFieldName>,
    "required" | "pattern" | "validate"
  >;
}

/** A text or number input of the car form. */
export function TextField({ control, name, rules, ...input }: TextFieldProps) {
  const { field, fieldState } = useController({ control, name, rules });
  return <Input {...input} {...field} error={fieldState.error?.message} />;
}
