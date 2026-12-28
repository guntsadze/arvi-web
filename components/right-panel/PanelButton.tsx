import type { ButtonHTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface PanelButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: LucideIcon;
  label: string;
}

/** A small icon button of the right column. */
export const PanelButton = (props: PanelButtonProps) => {
  const { icon: Icon, label, className, ...rest } = props;
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      className={cn(
        "flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-text-secondary transition-colors hover:bg-surface-2 hover:text-text-primary",
        className,
      )}
      {...rest}
    >
      <Icon size={16} />
    </button>
  );
};
