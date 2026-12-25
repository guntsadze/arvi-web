import { useController, type Control } from "react-hook-form";
import { cn } from "@/lib/utils";
import type { CarFormValues } from "@/types/carForm.types";

/** Whether others see the car. */
export function PublicSwitch({ control }: { control: Control<CarFormValues> }) {
  const { field } = useController({ control, name: "isPublic" });
  const isPublic = field.value;

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isPublic}
      onClick={() => field.onChange(!isPublic)}
      className="flex items-center gap-2 text-sm font-medium text-text-primary"
    >
      <span
        className={cn(
          "flex h-6 w-11 items-center rounded-full p-0.5 transition-colors",
          isPublic ? "justify-end bg-primary" : "bg-text-muted",
        )}
      >
        <span className="h-5 w-5 rounded-full bg-background" />
      </span>
      საჯარო
    </button>
  );
}
