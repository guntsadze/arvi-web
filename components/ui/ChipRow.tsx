import { cn } from "@/lib/utils";

interface ChipRowProps<T> {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T | null | undefined;
  onChange: (value: T | null) => void;
  /** The answers stand beside the question, not under it. */
  isInline?: boolean;
}

/** Answers to click instead of a menu. The chosen one is amber. */
export const ChipRow = <T extends string | boolean>(props: ChipRowProps<T>) => (
  <div
    role="group"
    aria-label={props.label}
    className={cn(
      props.isInline
        ? "flex items-center justify-between gap-3"
        : "space-y-1.5",
    )}
  >
    <p className="text-sm font-medium text-text-secondary">{props.label}</p>
    <div className="flex shrink-0 flex-wrap gap-1.5">
      {props.options.map(({ value, label }) => {
        const isOn = value === props.value;
        return (
          <button
            key={label}
            type="button"
            aria-pressed={isOn}
            // A second click takes the answer back.
            onClick={() => props.onChange(isOn ? null : value)}
            className={cn(
              "min-h-9 rounded-md px-2 py-1 text-left text-xs @2xl:px-3 @2xl:text-sm font-medium transition-colors",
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
  </div>
);
