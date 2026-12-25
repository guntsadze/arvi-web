import { forwardRef } from "react";
import { Input } from "./Input";
import type { InputProps } from "./Input";

export type DateInputProps = Omit<InputProps, "type" | "leftIcon">;

/** An Input that picks a date. The browser draws the picker in the page's theme. */
export const DateInput = forwardRef<HTMLInputElement, DateInputProps>(
  (props, ref) => <Input ref={ref} type="date" {...props} />,
);

DateInput.displayName = "DateInput";
