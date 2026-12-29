import { cn } from "@/lib/utils";

interface SwitchRowProps {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}

/** "Pick one of these" as one bar, where the picked part is lighter. */
export const SwitchRow = (props: SwitchRowProps) => (
  <div
    role="group"
    aria-label={props.label}
    className="flex rounded-md bg-[var(--field-bg,var(--color-background))] p-1"
  >
    {props.options.map(({ value, label }) => {
      const isPicked = value === props.value;
      return (
        <button
          key={value}
          type="button"
          aria-pressed={isPicked}
          onClick={() => props.onChange(value)}
          className={cn(
            "h-8 flex-auto rounded-md px-1.5 text-xs font-medium transition-colors",
            isPicked
              ? "bg-surface-2 text-text-primary"
              : "text-text-secondary hover:text-text-primary",
          )}
        >
          {label}
        </button>
      );
    })}
  </div>
);
