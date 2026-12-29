import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface PartMarkProps {
  /** 0 while there is none. */
  rating: number;
  /** How much of the part is filled, from 0 to 1. */
  share: number;
  isOpen: boolean;
}

/** A grey circle. A green ring grows around it, and filled it is all green. */
export const PartMark = ({ rating, share, isOpen }: PartMarkProps) => (
  <span
    style={{
      backgroundImage: `conic-gradient(var(--color-primary) ${share * 100}%, var(--color-text-muted) 0)`,
    }}
    className={cn(
      "block rounded-full p-0.75 transition-transform",
      isOpen ? "scale-120" : "group-hover:scale-110",
    )}
  >
    <span
      className={cn(
        "flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold transition-colors",
        share === 1
          ? "bg-primary text-primary-foreground"
          : "bg-background text-text-secondary",
      )}
    >
      {rating || <Plus size={16} />}
    </span>
  </span>
);
