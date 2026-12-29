import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface PartNameProps {
  title: string;
  answered: number;
  asked: number;
  isChosen: boolean;
  /** Stands on the part itself, not beside it. */
  isInside: boolean;
}

/** The name of a part of the car, with how many of its questions are answered. */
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
    {props.answered === props.asked ? (
      <Check size={16} strokeWidth={3} aria-label="შევსებულია" />
    ) : (
      <span className="tabular-nums">
        {props.answered}/{props.asked}
      </span>
    )}
  </span>
);
