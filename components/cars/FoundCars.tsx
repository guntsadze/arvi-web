import { CarRowsSkeleton } from "@/components/loaders/CarSkeletons";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { cn } from "@/lib/utils";
import { carsService, type CarWithOwner } from "@/services/cars/cars.service";
import { CarList } from "./CarList";
import { NoCars } from "./NoCars";

/** Everyone's cars in rows, loaded as the page scrolls. */
export function FoundCars() {
  const {
    data: cars,
    loading,
    error,
  } = useInfiniteScroll<CarWithOwner>((page) =>
    carsService.search({ page, limit: 10 }),
  );

  return (
    <>
      {error && <p className="py-10 text-center text-error">{error}</p>}
      {!error && !loading && cars.length === 0 && <NoCars />}
      <CarList cars={cars} loading={loading} />
      {loading && (
        <div className={cn(cars.length > 0 && "mt-4")}>
          <CarRowsSkeleton count={cars.length > 0 ? 2 : 6} />
        </div>
      )}
    </>
  );
}
