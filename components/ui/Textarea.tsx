import { forwardRef, useId } from "react";
import type { TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { FieldFrame } from "./FieldFrame";
import type { FormControlProps } from "./types";

export interface TextareaProps
  extends FormControlProps, TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helperText, id, className, rows = 4, ...props }, ref) => {
    const generatedId = useId();
    const textareaId = id ?? generatedId;

    return (
      <FieldFrame
        label={label}
        error={error}
        helperText={helperText}
        htmlFor={textareaId}
      >
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          aria-invalid={!!error}
          // Never empty: `field.css` knows by it whether something is typed.
          placeholder=" "
          className={cn(
            "field-control resize-y py-2.5 placeholder:text-text-muted",
            className,
          )}
          {...props}
        />
      </FieldFrame>
    );
  },
);

Textarea.displayName = "Textarea";
