import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PartNameProps {
  title: string;
  isChosen: boolean;
  /** Stands on the part itself, not beside it. */
  isInside: boolean;
  /** What is known about the part, in a word. */
  children: ReactNode;
}

/** The name of a part of the car. */
export const PartName = (props: PartNameProps) => (
  <span
    className={cn(
      "flex items-center justify-center gap-x-1.5 text-xs font-medium whitespace-nowrap transition-colors @md:text-sm",
      !props.isInside && "flex-col @sm:flex-row",
      !props.isChosen && "text-text-secondary group-hover:text-text-primary",
      props.isChosen &&
        (props.isInside
          ? // On a small part the name is wider than the part.
            "rounded-md bg-primary px-1 text-primary-foreground"
          : "text-primary"),
    )}
  >
    {props.title}
    {props.children}
  </span>
);
