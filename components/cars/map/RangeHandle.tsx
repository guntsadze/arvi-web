import type { KeyboardEvent, PointerEvent } from "react";

interface RangeHandleProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  text: string;
  isVertical: boolean;
  /** Where it stands on the track, in percent from the start. */
  percent: number;
  /** The value under the mouse. */
  valueAt: (event: PointerEvent) => number;
  onChange: (value: number) => void;
}

const KEY_STEPS: Record<string, number> = {
  ArrowRight: 1,
  ArrowUp: 1,
  ArrowLeft: -1,
  ArrowDown: -1,
  PageUp: 10,
  PageDown: -10,
};

/** One end of the filter: dragged, or moved with the arrow keys. */
export function RangeHandle(props: RangeHandleProps) {
  const { value, min, max, step, isVertical, percent, valueAt } = props;
  const change = (next: number) => {
    const kept = Math.min(max, Math.max(min, next));
    if (kept !== value) props.onChange(kept);
  };

  const handleKey = (event: KeyboardEvent) => {
    const steps = KEY_STEPS[event.key];
    if (!steps) return;
    event.preventDefault();
    change(value + steps * step);
  };

  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label={props.label}
      aria-orientation={isVertical ? "vertical" : "horizontal"}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={props.text}
      onKeyDown={handleKey}
      onPointerDown={(event) =>
        event.currentTarget.setPointerCapture(event.pointerId)
      }
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          change(valueAt(event));
        }
      }}
      style={isVertical ? { bottom: `${percent}%` } : { left: `${percent}%` }}
      className={`absolute z-10 flex h-6 w-6 cursor-grab touch-none items-center justify-center rounded-full active:cursor-grabbing ${
        isVertical
          ? "left-1/2 -translate-x-1/2 translate-y-1/2"
          : "top-1/2 -translate-x-1/2 -translate-y-1/2"
      }`}
    >
      <span className="h-4 w-4 rounded-full bg-highlight" />
    </div>
  );
}
