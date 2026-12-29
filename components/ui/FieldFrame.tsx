import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { FormControlProps } from "./types";

interface FieldFrameProps extends FormControlProps {
  /** The id of the control inside. */
  htmlFor: string;
  /** Stands at the start of the field. */
  icon?: ReactNode;
  /** The label never lies inside: the browser shows something there itself. */
  isUp?: boolean;
  /** The input, select or textarea, with the class `field-control`. */
  children: ReactNode;
}

/**
 * What every field of the site is made of. Its label lies inside like a
 * placeholder and moves onto the frame when the field is used: `app/field.css`.
 */
export function FieldFrame(props: FieldFrameProps) {
  const { label, error, helperText, htmlFor, icon, isUp, children } = props;

  return (
    // The space above is for the half of the label that is out of the frame.
    <div className={cn("w-full", label && "pt-1.5")}>
      <div
        className={cn(
          "field text-sm text-text-primary has-disabled:cursor-not-allowed has-disabled:opacity-50",
          icon && "has-icon",
          isUp && "is-up",
        )}
      >
        {children}
        {icon && (
          <span className="pointer-events-none absolute top-0 left-3 flex h-10 items-center text-text-muted">
            {icon}
          </span>
        )}
        <fieldset aria-hidden className="field-line">
          {label && (
            <legend>
              <span>{label}</span>
            </legend>
          )}
        </fieldset>
        {label && (
          <label htmlFor={htmlFor} className="field-label">
            {label}
          </label>
        )}
      </div>
      {error ? (
        <p className="mt-1.5 text-sm text-error">{error}</p>
      ) : helperText ? (
        <p className="mt-1.5 text-sm text-text-muted">{helperText}</p>
      ) : null}
    </div>
  );
}
