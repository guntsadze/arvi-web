import {
  Select,
  type SelectOption,
  type SelectProps,
} from "@/components/ui/Select";

interface FilterSelectProps extends Omit<SelectProps, "label" | "placeholder"> {
  /** What is filtered. Sorting has none: something is always chosen there. */
  label?: string;
  options: SelectOption[];
}

export function FilterSelect({ label, options, ...props }: FilterSelectProps) {
  return (
    <Select
      label={label}
      aria-label={label ? undefined : "დალაგება"}
      options={label ? [{ value: "", label: "ყველა" }, ...options] : options}
      {...props}
    />
  );
}
