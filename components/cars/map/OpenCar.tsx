import { CarOwner } from "@/components/cars/carPage/CarOwner";
import { CarPhotos } from "@/components/cars/CarPhotos";
import { FactList } from "@/components/cars/FactList";
import { CarHistory } from "@/components/cars/records/CarHistory";
import { OpenCarSkeleton } from "@/components/loaders/CarSkeletons";
import { carFacts } from "@/components/marketplace/listing/carFacts";
import { Unfolded } from "@/components/ui/Unfolded";
import { useUnlistedItem } from "@/hooks/useUnlistedItem";
import { carsService, type CarWithOwner } from "@/services/cars/cars.service";

interface OpenCarProps {
  id: string;
  onClose: () => void;
}

/** A car unfolded under the map. The map has only its photo and numbers. */
export function OpenCar({ id, onClose }: OpenCarProps) {
  const { item: car, error } = useUnlistedItem(
    id,
    (carId) => carsService.getCarDetails(carId),
    "მანქანა ვერ ჩაიტვირთა",
  );
  const name = car ? `${car.year} ${car.make} ${car.model}` : "მანქანა";

  return (
    <Unfolded title={name} className="scroll-mt-52" onClose={onClose}>
      {error && <p className="py-20 text-center text-sm text-error">{error}</p>}
      {!car && !error && (
        // Tall, so that the page can scroll to it before it has loaded.
        <OpenCarSkeleton className="min-h-screen" />
      )}
      {car && <CarView car={car} name={name} />}
    </Unfolded>
  );
}

function CarView({ car, name }: { car: CarWithOwner; name: string }) {
  // The title has the first three already.
  const facts = carFacts(car).filter(({ value }) => !name.includes(value));

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 @xl:grid-cols-[minmax(0,3fr)_minmax(15rem,2fr)]">
        <CarPhotos car={car} alt={name} />
        <div className="flex min-w-0 flex-col gap-5">
          {/* Leaves room for the button that closes the car. */}
          <div className="space-y-1 @xl:pr-10">
            <h2 className="text-xl font-bold break-words">{name}</h2>
            {car.nickname && (
              <p className="text-sm text-text-secondary">„{car.nickname}“</p>
            )}
          </div>
          <FactList facts={facts} />
          {car.description && (
            <p className="thin-scrollbar text-sm break-words whitespace-pre-line text-text-secondary @xl:max-h-40 @xl:overflow-y-auto">
              {car.description}
            </p>
          )}
          <div className="mt-auto">
            <CarOwner owner={car.user} />
          </div>
        </div>
      </div>
      <CarHistory
        carId={car.id}
        carMileage={car.mileage}
        ownerId={car.user.id}
      />
    </div>
  );
}
