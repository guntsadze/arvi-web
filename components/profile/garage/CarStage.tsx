import Link from "next/link";
import type { Car } from "@/types/car.types";
import { CarPhoto } from "./CarPhoto";
import { CarStageActions } from "./CarStageActions";
import { carTitle } from "./carTitle";

interface CarStageProps {
  car: Car;
  isOwner: boolean;
  onEdit: (car: Car) => void;
  onSell: (car: Car) => void;
}

/** The chosen car, as wide as the garage: its photo, name and main numbers. */
export function CarStage({ car, isOwner, onEdit, onSell }: CarStageProps) {
  const fullName = `${car.make} ${car.model}`;

  return (
    <div className="relative">
      <div className="relative aspect-[4/3] w-full md:aspect-[21/9]">
        {/* The key swaps the photo at once instead of leaving the old car up while the new one loads. */}
        <CarPhoto
          key={car.id}
          car={car}
          sizes="(max-width: 1024px) 100vw, 800px"
          iconSize={96}
        />
      </div>

      <CarStageActions
        car={car}
        isOwner={isOwner}
        onEdit={onEdit}
        onSell={onSell}
      />

      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 bg-surface-1 px-4 py-4 md:absolute md:inset-x-0 md:bottom-0 md:bg-background/90 md:px-6">
        <div className="min-w-0">
          <h2 className="truncate text-xl font-black text-text-primary md:text-2xl">
            <Link href={`/cars/${car.id}`} className="hover:underline">
              {carTitle(car)}
            </Link>
          </h2>
          {car.nickname && (
            <p className="truncate text-sm text-text-secondary">{fullName}</p>
          )}
        </div>
        <dl className="flex gap-6 md:gap-8">
          <Spec label="წელი" value={car.year} />
          <Spec label="ცხ.ძ." value={car.horsepower} />
          <Spec label="კმ" value={car.mileage?.toLocaleString()} />
        </dl>
      </div>
    </div>
  );
}

function Spec({ label, value }: { label: string; value?: string | number }) {
  if (!value) return null;
  return (
    <div className="flex flex-col-reverse">
      <dt className="text-xs text-text-secondary">{label}</dt>
      <dd className="text-lg font-bold text-text-primary">{value}</dd>
    </div>
  );
}
