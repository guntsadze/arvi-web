import { ChevronRight } from "lucide-react";

/** The small arrow of a link to a whole list. The link is the `group`. */
export const BoxedArrow = () => (
  <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center border border-border bg-surface-1 text-text-secondary transition-colors group-hover:border-accent group-hover:text-text-primary">
    <ChevronRight size={10} />
  </span>
);
