import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface PanelCardProps {
  icon: LucideIcon;
  title: string;
  /** A button on the right of the heading. */
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** A card of the right column. It looks like the lists of the side menu. */
export const PanelCard = (props: PanelCardProps) => {
  const { icon: Icon, title, action, className, children } = props;
  return (
    <section
      aria-label={title}
      className={cn(
        "flex flex-col rounded-md glass bg-surface-2/40 dark:bg-white/8 py-2",
        className,
      )}
    >
      <div className="flex min-h-9 items-center gap-2 px-3 pb-1">
        <Icon size={17} className="text-text-secondary" />
        <h2 className="flex-1 text-base font-semibold text-text-primary">
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
};
