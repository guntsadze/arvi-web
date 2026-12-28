import { FactList } from "@/components/cars/FactList";
import { carFacts } from "@/components/marketplace/listing/carFacts";
import { BODY_TYPES, labelOf } from "@/constants/carOptions";
import type { Car } from "@/types/car.types";

/** The numbers in two columns, then the owner's own words. */
export function BackFacts({ car }: { car: Car }) {
  const more = [
    { label: "ძარა", value: labelOf(BODY_TYPES, car.bodyType) },
    { label: "ფერი", value: car.color },
  ];
  const facts = [
    ...carFacts(car),
    ...more.flatMap(({ label, value }) => (value ? [{ label, value }] : [])),
  ];

  return (
    <>
      <FactList
        facts={facts}
        className="@md:grid @md:grid-cols-2 @md:gap-x-10 @md:gap-y-3 @md:space-y-0"
      />
      {car.description && (
        <p className="mt-4 text-sm break-words whitespace-pre-line text-text-secondary">
          {car.description}
        </p>
      )}
    </>
  );
}
