import type { ReactNode } from "react";

interface DetailItemProps {
  label: string;
  value?: string | number | boolean | null;
  icon?: ReactNode;
}

/** One labelled fact about a car. Nothing is drawn for a value nobody filled in. */
export function DetailItem({ label, value, icon }: DetailItemProps) {
  if (value === null || value === undefined || value === "" || value === 0)
    return null;

  const text = typeof value === "boolean" ? (value ? "კი" : "არა") : value;

  return (
    <div className="group p-4 rounded-xl bg-surface-1/20 border border-border/50 hover:border-border transition-all">
      <div className="flex items-center gap-2 mb-1">
        {icon && <span className="text-text-secondary">{icon}</span>}
        <p className="text-text-secondary text-[11px] font-mono uppercase tracking-widest">
          {label}
        </p>
      </div>
      <p className="text-text-primary text-sm font-medium">{text}</p>
    </div>
  );
}
