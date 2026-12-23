import { forwardRef, useId } from "react";
import type { InputHTMLAttributes } from "react";

interface RatingSliderProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "size"
> {
  label: string;
  /** The current value, shown next to the label. */
  rating?: number;
}

export const RatingSlider = forwardRef<HTMLInputElement, RatingSliderProps>(
  ({ label, rating, ...props }, ref) => {
    const id = useId();

    return (
      <div className="w-full">
        <div className="mb-1.5 flex justify-between text-sm font-medium">
          <label htmlFor={id} className="text-text-secondary">
            {label}
          </label>
          <span className="text-text-primary">{rating ?? 0}/10</span>
        </div>
        <input
          ref={ref}
          id={id}
          type="range"
          min={0}
          max={10}
          className="w-full cursor-pointer accent-accent"
          {...props}
        />
      </div>
    );
  },
);

RatingSlider.displayName = "RatingSlider";
