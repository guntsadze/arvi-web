import { AnimatePresence } from "framer-motion";
import { CarPanel } from "@/components/cars/CarPanel";
import { CarRow } from "@/components/cars/CarRow";
import { useOpenItem } from "@/hooks/useOpenItem";
import { useUnlistedItem } from "@/hooks/useUnlistedItem";
import { carsService, type CarWithOwner } from "@/services/cars/cars.service";

interface CarListProps {
  cars: CarWithOwner[];
  loading: boolean;
}

/** Cars in rows. A click opens one in a panel on the right. */
export function CarList({ cars, loading }: CarListProps) {
  const { openId, open, close } = useOpenItem("car");
  const listed = cars.find(({ id }) => id === openId);
  const unlisted = useUnlistedItem(
    loading || listed ? null : openId,
    (id) => carsService.getCarDetails(id),
    "მანქანა ვერ ჩაიტვირთა",
  );
  const openCar =
    listed ?? (unlisted.item?.id === openId ? unlisted.item : null);

  return (
    <>
      {unlisted.error && (
        <p className="mb-4 text-sm text-error">{unlisted.error}</p>
      )}
      {cars.length > 0 && (
        <ul className="glass divide-y divide-border overflow-hidden rounded-md border border-border bg-surface-1">
          {cars.map((car) => (
            <CarRow key={car.id} car={car} onOpen={() => open(car.id)} />
          ))}
        </ul>
      )}
      <AnimatePresence>
        {openCar && <CarPanel car={openCar} onClose={close} />}
      </AnimatePresence>
    </>
  );
}
