import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { FieldFrame } from "./FieldFrame";
import type { FormControlProps } from "./types";

export interface InputProps
  extends
    FormControlProps,
    Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  leftIcon?: ReactNode;
  /** Text in front of what is typed, like +995. */
  prefix?: string;
}

/** The browser writes its own dd/mm/yyyy in these. */
const PICKED_TYPES = ["date", "datetime-local", "month", "time"];

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    { label, error, helperText, leftIcon, prefix, id, className, ...props },
    ref,
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    return (
      <FieldFrame
        label={label}
        error={error}
        helperText={helperText}
        htmlFor={inputId}
        icon={leftIcon ?? prefix}
        isUp={!!prefix || PICKED_TYPES.includes(props.type ?? "")}
      >
        <input
          ref={ref}
          id={inputId}
          aria-invalid={!!error}
          // Never empty: `field.css` knows by it whether something is typed.
          placeholder=" "
          className={cn(
            "field-control placeholder:text-text-muted",
            prefix && "pl-14",
            className,
          )}
          {...props}
        />
      </FieldFrame>
    );
  },
);

Input.displayName = "Input";
