import { cn } from "@/lib/utils";

const STEPS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

interface RatingStepsProps {
  label: string;
  /** 0 while there is none. */
  rating: number;
  onChange: (rating: number) => void;
}

/** Ten steps to click, filled up to the rating. */
export const RatingSteps = (props: RatingStepsProps) => (
  <div role="group" aria-label={props.label} className="space-y-1.5">
    <p className="flex justify-between text-sm font-medium text-text-secondary">
      {props.label}
      {props.rating > 0 && (
        <span className="text-text-primary">{props.rating}/10</span>
      )}
    </p>
    <div className="flex gap-1">
      {STEPS.map((step) => (
        <button
          key={step}
          type="button"
          aria-label={`${step}/10`}
          aria-pressed={step === props.rating}
          onClick={() => props.onChange(step)}
          className={cn(
            "h-6 flex-1 rounded-md transition-colors",
            step <= props.rating
              ? "bg-primary"
              : "bg-surface-2 hover:bg-surface-1-hover",
          )}
        />
      ))}
    </div>
  </div>
);
