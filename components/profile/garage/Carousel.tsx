import type { ReactNode } from "react";
import { useSwipe } from "@/hooks/useSwipe";
import { cn } from "@/lib/utils";

/** How a slide looks this many places away from the middle one. */
const PLACES = [
  { shift: 0, scale: 1, look: "z-30" },
  { shift: 70, scale: 0.34, look: "z-20 opacity-60 hover:opacity-90" },
  { shift: 100, scale: 0.2, look: "z-10 opacity-35 hover:opacity-70" },
];
const OUT_OF_SIGHT = { shift: 120, scale: 0.1, look: "invisible opacity-0" };

export interface Slide {
  id: string;
  label: string;
  /** Told whether it is in the middle, where a photo must be sharper. */
  content: (isMiddle: boolean) => ReactNode;
  /** A click on it at the side. Without it the slide comes to the middle. */
  onSideClick?: () => void;
}

interface CarouselProps {
  slides: Slide[];
  /** Which slide is in the middle. */
  index: number;
  /** Any whole number: past the last slide comes the first. */
  onMove: (index: number) => void;
  /** Gives the middle one room for text, where a photo needs less. */
  isRoomy: boolean;
}

/** One large slide with the neighbours shrinking away on both sides. */
export function Carousel({ slides, index, onMove, isRoomy }: CarouselProps) {
  const { area, offset, handlers } = useSwipe<HTMLDivElement>((step) =>
    onMove(index + step),
  );
  const isHeld = offset !== null;

  return (
    <div
      ref={area}
      {...handlers}
      className={cn(
        "relative isolate cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing md:aspect-[3/1] md:h-auto",
        isRoomy ? "h-[clamp(18rem,calc(100dvh-24rem),28rem)]" : "aspect-[2/1]",
      )}
    >
      {slides.map(({ id, label, content, onSideClick }, i) => {
        const away = shortestWay(i - index, slides.length);
        const place = PLACES[Math.abs(away)] ?? OUT_OF_SIGHT;
        const shift = Math.sign(away) * place.shift;
        return (
          <div
            key={id}
            style={{
              transform: `translate(calc(${shift - 50}% + ${offset ?? 0}px), -50%) scale(${place.scale})`,
            }}
            className={cn(
              "absolute top-1/2 left-1/2 overflow-hidden rounded-lg duration-300 motion-reduce:transition-none",
              isRoomy && away === 0
                ? "h-full w-full md:w-[max(52%,min(100%,42rem))]"
                : "aspect-[16/10] w-[76%] md:w-[52%]",
              isHeld ? "transition-none" : "transition-[transform,opacity]",
              place.look,
            )}
          >
            <div className="h-full" inert={away !== 0}>
              {content(away === 0)}
            </div>
            {away !== 0 && (
              <button
                type="button"
                aria-label={label}
                onClick={onSideClick ?? (() => onMove(i))}
                className="absolute inset-0"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

/** Going round, the last slide is one step to the left of the first. */
function shortestWay(steps: number, count: number) {
  const right = ((steps % count) + count) % count;
  return right > count / 2 ? right - count : right;
}
