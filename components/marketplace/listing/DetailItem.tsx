import type { ReactNode } from "react";

interface DetailItemProps {
  label: string;
  value?: string | number | boolean | null;
  icon?: ReactNode;
}

/** One fact about a car, as "label: value" in a <dl>. Nothing is drawn for a value nobody filled in. */
export function DetailItem({ label, value, icon }: DetailItemProps) {
  if (value === null || value === undefined || value === "" || value === 0)
    return null;

  const text = typeof value === "boolean" ? (value ? "კი" : "არა") : value;

  return (
    <div className="flex items-baseline gap-1.5 text-sm">
      {icon && <span className="self-center text-text-secondary">{icon}</span>}
      <dt className="text-text-secondary">{label}:</dt>
      <dd className="font-medium break-words text-text-primary">{text}</dd>
    </div>
  );
}
