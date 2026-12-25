import { CarOwner } from "@/components/cars/carPage/CarOwner";
import { CarPhotos } from "@/components/cars/CarPhotos";
import { CarHistory } from "@/components/cars/records/CarHistory";
import { CarSpecs } from "@/components/marketplace/listing/CarSpecs";
import { SidePanel } from "@/components/ui/SidePanel";
import type { CarWithOwner } from "@/services/cars/cars.service";

interface CarPanelProps {
  car: CarWithOwner;
  onClose: () => void;
}

/** A car opened over the cars list. */
export function CarPanel({ car, onClose }: CarPanelProps) {
  const name = `${car.year} ${car.make} ${car.model}`;

  return (
    <SidePanel title={name} onClose={onClose} wide>
      <CarPhotos car={car} alt={name} />
      <CarOwner owner={car.user} />
      <CarSpecs car={car} description={car.description} />
      <div className="@container">
        <CarHistory
          carId={car.id}
          carMileage={car.mileage}
          ownerId={car.user.id}
        />
      </div>
    </SidePanel>
  );
}
