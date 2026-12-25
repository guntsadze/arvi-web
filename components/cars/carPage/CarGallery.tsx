import Image from "next/image";
import { Car as CarIcon } from "lucide-react";
import type { Car } from "@/services/cars/cars.service";

/** The first photo large, the rest as small ones under it. */
export function CarGallery({ car }: { car: Car }) {
  const name = `${car.make} ${car.model}`;
  const [main, ...rest] = car.photos ?? [];

  if (!main) {
    return (
      <div className="relative flex aspect-video flex-col items-center justify-center gap-4 rounded-xl bg-surface-1">
        <CarIcon size={80} className="text-text-primary" />
        <p className="text-lg text-text-secondary">ფოტოები არ არის ატვირთული</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="relative aspect-video overflow-hidden rounded-xl bg-surface-1">
        <Image
          src={main.url}
          alt={`${name} - მთავარი ფოტო`}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      {rest.length > 0 && (
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-5 lg:grid-cols-6">
          {rest.map((photo, index) => (
            <div
              key={photo.id}
              className="relative aspect-square overflow-hidden rounded-lg bg-surface-1"
            >
              <Image
                src={photo.url}
                alt={`${name} - ფოტო ${index + 2}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 25vw, 15vw"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
