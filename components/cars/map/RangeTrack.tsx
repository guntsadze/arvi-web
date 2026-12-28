import { useRef, type PointerEvent } from "react";
import { cn } from "@/lib/utils";
import type { Range } from "./axisScale";
import { RangeHandle } from "./RangeHandle";

interface RangeTrackProps {
  label: string;
  limits: Range;
  /** Null while nothing is filtered. */
  range: Range | null;
  step: number;
  format: (value: number) => string;
  isVertical?: boolean;
  onChange: (range: Range | null) => void;
}

/** The whole axis as a line with two rings. Between them is what the map shows. */
export function RangeTrack(props: RangeTrackProps) {
  const { label, limits, step, format, isVertical = false, onChange } = props;
  const track = useRef<HTMLDivElement>(null);
  const [lowest, highest] = limits;
  const [from, to] = props.range ?? limits;
  const percentOf = (value: number) =>
    ((value - lowest) / (highest - lowest)) * 100;

  const valueAt = (event: PointerEvent) => {
    const box = track.current?.getBoundingClientRect();
    if (!box) return lowest;
    const part = isVertical
      ? (box.bottom - event.clientY) / box.height
      : (event.clientX - box.left) / box.width;
    return Math.round((lowest + part * (highest - lowest)) / step) * step;
  };

  const change = (next: Range) => {
    const isWhole = next[0] <= lowest && next[1] >= highest;
    onChange(isWhole ? null : next);
  };

  const shared = { step, isVertical, valueAt };
  return (
    <div
      ref={track}
      className={cn(
        "relative rounded-full bg-surface-2",
        isVertical ? "h-full w-1" : "h-1 w-full",
      )}
    >
      <div
        className={cn(
          "absolute rounded-full bg-primary",
          isVertical ? "inset-x-0" : "inset-y-0",
        )}
        style={
          isVertical
            ? { bottom: `${percentOf(from)}%`, top: `${100 - percentOf(to)}%` }
            : { left: `${percentOf(from)}%`, right: `${100 - percentOf(to)}%` }
        }
      />
      <RangeHandle
        {...shared}
        label={`${label}, დან`}
        text={format(from)}
        value={from}
        min={lowest}
        max={to - step}
        percent={percentOf(from)}
        onChange={(value) => change([value, to])}
      />
      <RangeHandle
        {...shared}
        label={`${label}, მდე`}
        text={format(to)}
        value={to}
        min={from + step}
        max={highest}
        percent={percentOf(to)}
        onChange={(value) => change([from, value])}
      />
    </div>
  );
}
