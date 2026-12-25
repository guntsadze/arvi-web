"use client";

import type {
  Control,
  FieldValues,
  Path,
  PathValue,
  RegisterOptions,
} from "react-hook-form";
import { useController } from "react-hook-form";
import { cn } from "@/lib/utils";

export interface ToggleGroupOption<TValue extends string = string> {
  value: TValue;
  label: string;
}

export interface ToggleGroupProps<
  TFieldValues extends FieldValues,
  TValue extends string = string,
> {
  label?: string;
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  options: readonly ToggleGroupOption<TValue>[];
  /** With a `required` rule the choice can be changed but not taken back. */
  rules?: Pick<RegisterOptions<TFieldValues>, "required">;
}

/**
 * "Pick one of these" as buttons, tied to a react-hook-form field.
 */
export function ToggleGroup<
  TFieldValues extends FieldValues,
  TValue extends string = string,
>({
  label,
  name,
  control,
  options,
  rules,
}: ToggleGroupProps<TFieldValues, TValue>) {
  const {
    field: { value, onChange, ref },
    fieldState: { error },
  } = useController({ name, control, rules });

  const pick = (option: TValue) => {
    const isTakenBack = option === value && !rules?.required;
    onChange((isTakenBack ? "" : option) as PathValue<TFieldValues, Path<TFieldValues>>);
  };

  return (
    <div role="group" aria-label={label}>
      {label && (
        <p className="mb-1.5 text-sm font-medium text-text-secondary">{label}</p>
      )}
      <div className="flex flex-wrap gap-2">
        {options.map((option, index) => {
          const isActive = value === option.value;
          return (
            <button
              key={option.value}
              type="button"
              // A failed save focuses the group through its first button.
              ref={index === 0 ? ref : undefined}
              aria-pressed={isActive}
              onClick={() => pick(option.value)}
              className={cn(
                "min-h-9 rounded-md border px-3 py-1.5 text-sm font-medium transition-colors",
                isActive
                  ? "border-primary bg-primary/10 text-text-primary"
                  : "border-border bg-surface-1 text-text-secondary hover:border-primary/50 hover:text-text-primary",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      {error && <p className="mt-1.5 text-xs text-error">{error.message}</p>}
    </div>
  );
}
