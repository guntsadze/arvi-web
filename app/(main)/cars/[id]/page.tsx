import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar } from "lucide-react";
import { cookies } from "next/headers";
import { CarGallery } from "@/components/cars/carPage/CarGallery";
import { CarOwner } from "@/components/cars/carPage/CarOwner";
import { CarSpecs } from "@/components/cars/carPage/CarSpecs";
import { CarHistory } from "@/components/cars/records/CarHistory";
import { carsService } from "@/services/cars/cars.service";

export default async function CarPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;

  const car = await carsService.getCarDetails(id, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!car) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background text-text-primary py-8">
      <div className="@container max-w-6xl mx-auto px-4">
        <Link
          href="/cars"
          className="inline-flex items-center gap-2 text-accent hover:text-accent mb-6 transition-colors"
        >
          ← უკან მანქანების სიაში
        </Link>

        <div className="grid lg:grid-cols-2 gap-8">
          <CarGallery car={car} />

          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold">
                {car.year} {car.make} {car.model}
              </h1>
              {car.nickname && (
                <p className="text-2xl text-accent mt-2">„{car.nickname}“</p>
              )}
            </div>

            <CarOwner owner={car.user} />
            <CarSpecs car={car} />

            {car.description && (
              <div className="bg-surface-1 rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-3">აღწერა</h3>
                <p className="text-text-secondary leading-relaxed whitespace-pre-wrap">
                  {car.description}
                </p>
              </div>
            )}

            <div className="text-sm text-text-secondary flex items-center gap-2">
              <Calendar size={16} />
              დამატებულია: {new Date(car.createdAt).toLocaleDateString("ka-GE")}
            </div>
          </div>
        </div>

        <CarHistory
          carId={car.id}
          carMileage={car.mileage}
          ownerId={car.user.id}
        />
      </div>
    </div>
  );
}
