import { useController, type Control } from "react-hook-form";
import { BODY_TYPES } from "@/constants/carOptions";
import { cn } from "@/lib/utils";
import type { CarFormValues } from "@/types/carForm.types";
import { CarSilhouette } from "./CarSilhouette";

/** The outline of the car and the bodies it can have. */
export function BodyPicker({ control }: { control: Control<CarFormValues> }) {
  const { field } = useController({ control, name: "bodyType" });

  return (
    <>
      <div
        // A new one for every body, so that it fades in.
        key={field.value}
        className="animate-in fade-in mx-auto max-w-96 duration-500 motion-reduce:animate-none"
      >
        <CarSilhouette bodyType={field.value} className="w-full" />
      </div>
      <div
        role="group"
        aria-label="კაროსერია"
        className="flex flex-wrap justify-center gap-1.5"
      >
        {BODY_TYPES.map(({ value, label }) => {
          const isOn = value === field.value;
          return (
            <button
              key={value}
              type="button"
              aria-pressed={isOn}
              // A second click takes the answer back.
              onClick={() => field.onChange(isOn ? "" : value)}
              className={cn(
                "h-8 rounded-md px-2.5 text-xs font-medium transition-colors",
                isOn
                  ? "bg-primary text-primary-foreground"
                  : "bg-surface-2 text-text-secondary hover:text-text-primary",
              )}
            >
              {label}
            </button>
          );
        })}
      </div>
    </>
  );
}
