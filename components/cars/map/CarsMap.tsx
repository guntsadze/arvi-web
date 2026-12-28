import { NoCars } from "@/components/cars/NoCars";
import { MapSkeleton } from "@/components/loaders/MapSkeleton";
import { LoadFailed } from "@/components/marketplace/search/LoadFailed";
import { CARS_MAP_HEIGHT } from "@/components/photo-map/mapHeights";
import { useMapCars } from "@/hooks/useMapCars";
import { useOpenItem } from "@/hooks/useOpenItem";
import { AxesMap } from "./AxesMap";
import { OpenCar } from "./OpenCar";

/** Everyone's cars on a map. A chosen one unfolds under it. */
export function CarsMap() {
  const { cars, error, reload } = useMapCars();
  const { openId, open, close } = useOpenItem("car");

  if (error) return <LoadFailed message={error} onRetry={reload} />;
  if (!cars) return <MapSkeleton className={CARS_MAP_HEIGHT} />;
  if (cars.length === 0) return <NoCars />;

  return (
    <>
      <AxesMap cars={cars} openId={openId} onOpen={open} />
      {openId && (
        <div className="pt-4">
          <OpenCar key={openId} id={openId} onClose={close} />
        </div>
      )}
    </>
  );
}
