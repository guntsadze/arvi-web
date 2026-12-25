"use client";
import {
  Calendar,
  Gauge,
  Settings,
  Car,
  Activity,
  ArrowRightLeft,
  Fuel,
  Zap,
} from "lucide-react";
import type { ReactNode } from "react";
import Image from "next/image";
import type { Car as CarType } from "@/services/cars/cars.service";
import { Card } from "../ui/Card";

interface CarCardProps {
  car: CarType;
  onClick: () => void;
}

interface SpecRowProps {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}

const SpecRow = ({ icon, label, children }: SpecRowProps) => (
  <div className="flex justify-between items-center border-b border-dashed border-border pb-1">
    <span className="flex items-center gap-2">
      {icon} {label}
    </span>
    <span className="font-bold text-text-primary uppercase">{children}</span>
  </div>
);

/**
 * Light in both themes, like a number plate: `light` gives everything inside
 * the light theme's colours, and the mileage strip stays dark.
 */
export const CarCard = ({ car, onClick }: CarCardProps) => {
  const isElectric = /ELECTRIC|HYBRID/.test(car.fuelType);

  return (
    <Card
      onClick={onClick}
      className="light group relative bg-card min-h-[450px] flex flex-col rounded-md shadow-xl transition-all hover:-translate-y-2 duration-300 cursor-pointer border-border"
    >
      {/* ზედა დეკორატიული "წებოვანი ლენტი" */}
      {car.licensePlate && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-8 bg-surface-2 rotate-1 shadow-sm z-20 border-x border-border flex justify-center items-center">
          <span className="text-text-primary font-semibold text-sm drop-shadow-sm">
            {car.licensePlate}
          </span>
        </div>
      )}

      <div className="h-44 bg-surface-2 relative flex items-center justify-center overflow-hidden border-b-4 border-border">
        {car.photos && car.photos.length > 0 ? (
          <Image
            src={car.photos[0].url}
            alt={`${car.make} ${car.model}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
          />
        ) : (
          <Car className="w-24 h-24 text-text-muted group-hover:text-text-primary transition-colors duration-500" />
        )}
      </div>

      <div className="p-6 flex-1 flex flex-col">
        {/* სათაური */}
        <div className="mb-4 border-b-2 border-border pb-2">
          <h3 className="text-xs font-bold text-text-secondary uppercase tracking-[0.2em]">
            {car.model}
          </h3>
          <p className="text-3xl font-black text-text-primary uppercase leading-none truncate">
            {car.make}
          </p>
        </div>

        {/* ტექნიკური მონაცემების ბლოკი */}
        <div className="grid grid-cols-1 gap-2 font-mono text-[11px] text-text-secondary">
          <SpecRow icon={<Calendar size={12} />} label="YEAR">
            {car.year}
          </SpecRow>
          <SpecRow icon={<Activity size={12} />} label="ENGINE">
            {car.engine}
          </SpecRow>
          <SpecRow icon={<Gauge size={12} />} label="PERFORMANCE">
            {car.horsepower} HP / {car.torque} NM
          </SpecRow>
          <SpecRow icon={<ArrowRightLeft size={12} />} label="DRIVE / BODY">
            {car.driveType} / {car.bodyType}
          </SpecRow>
          <SpecRow icon={<Settings size={12} />} label="TRANS">
            {car.transmission}
          </SpecRow>
          <SpecRow
            icon={isElectric ? <Zap size={12} /> : <Fuel size={12} />}
            label="FUEL"
          >
            {car.fuelType}
          </SpecRow>

          {/* Mileage Section */}
          {car.mileage && (
            <div className="dark mt-4 bg-background text-text-primary p-2 flex justify-between items-center">
              <span className="text-[11px] uppercase tracking-widest text-text-secondary">
                Odometer Reading:
              </span>
              <span className="font-bold text-sm italic">
                {car.mileage.toLocaleString()}{" "}
                <small className="text-[11px]">KM</small>
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ID & Footer */}
      <div className="bg-surface-2 p-2 text-center border-t border-border flex justify-between px-4 items-center">
        <span className="font-mono text-[11px] text-text-secondary uppercase tracking-widest">
          SN: {car.id.toString().slice(-8).toUpperCase()}
        </span>
        <div className="flex gap-1">
          <div className="w-1 h-1 bg-text-muted rounded-full" />
          <div className="w-1 h-1 bg-text-muted rounded-full" />
          <div className="w-1 h-1 bg-text-muted rounded-full" />
        </div>
      </div>

      {/* Hover ეფექტი */}
      <div className="absolute inset-0 bg-accent/0 group-hover:bg-primary-hover/5 transition-colors pointer-events-none" />
    </Card>
  );
};
