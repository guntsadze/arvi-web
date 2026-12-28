import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SideRowProps {
  picture: ReactNode;
  title: string;
  details: (string | null)[];
  /** Whether the row is unfolded: the arrow then points down and stays. */
  isOpen?: boolean;
}

/** What a row of the side menu looks like. The link or button is the `group`. */
export const SideRow = ({ picture, title, details, isOpen }: SideRowProps) => (
  <span className="flex items-center gap-2.5 px-3 py-1.5">
    {picture && (
      <span className="shrink-0 rounded-md ring-1 ring-transparent transition-shadow group-hover:ring-highlight group-focus-visible:ring-highlight">
        {picture}
      </span>
    )}
    <span className="min-w-0 flex-1">
      <span className="block truncate text-sm font-medium text-text-primary">
        {title}
      </span>
      <span className="block truncate text-xs text-text-secondary">
        {details.filter(Boolean).join(" · ")}
      </span>
    </span>
    <ChevronRight
      size={16}
      className={cn(
        "shrink-0 text-text-primary transition",
        isOpen
          ? "rotate-90"
          : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100",
      )}
    />
  </span>
);
