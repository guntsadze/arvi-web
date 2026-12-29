import { cn } from "@/lib/utils";
import { carShape } from "./carShapes";

interface CarSilhouetteProps {
  bodyType: string;
  /** Draws itself over and over, while the photo is on its way. */
  isDrawing?: boolean;
  className?: string;
}

/** Stands in for the photo until there is one, in the shape of the chosen body. */
export function CarSilhouette(props: CarSilhouetteProps) {
  const { bodyType, isDrawing = false, className } = props;
  const { body, wheels } = carShape(bodyType);

  return (
    <svg
      viewBox="20 25 400 165"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinejoin="round"
      className={cn("w-3/4 text-text-muted", className)}
    >
      <path
        d={body}
        pathLength={1}
        className={cn(isDrawing && "draw-outline")}
      />
      {[wheels.front, wheels.rear].map((x) => (
        <circle
          key={x}
          cx={x}
          cy={wheels.y}
          r={wheels.radius}
          pathLength={1}
          className={cn("fill-surface-2", isDrawing && "draw-outline")}
        />
      ))}
    </svg>
  );
}
