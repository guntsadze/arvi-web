import {
  Select,
  type SelectOption,
  type SelectProps,
} from "@/components/ui/Select";

interface FilterSelectProps extends Omit<SelectProps, "label" | "placeholder"> {
  /** The first choice, meaning "don't filter by this". Sorting has none. */
  label?: string;
  options: SelectOption[];
}

export function FilterSelect({ label, options, ...props }: FilterSelectProps) {
  return (
    <Select
      aria-label={label ?? "დალაგება"}
      options={label ? [{ value: "", label }, ...options] : options}
      {...props}
    />
  );
}
