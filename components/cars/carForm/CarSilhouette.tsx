import { carShape } from "./carShapes";

/** Stands in for the photo until there is one, in the shape of the chosen body. */
export function CarSilhouette({ bodyType }: { bodyType: string }) {
  const { body, wheels } = carShape(bodyType);

  return (
    <svg
      viewBox="20 25 400 165"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinejoin="round"
      className="w-3/4 text-text-muted"
    >
      <path d={body} />
      {[wheels.front, wheels.rear].map((x) => (
        <circle
          key={x}
          cx={x}
          cy={wheels.y}
          r={wheels.radius}
          className="fill-surface-2"
        />
      ))}
    </svg>
  );
}
