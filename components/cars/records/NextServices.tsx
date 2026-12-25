import { BellRing } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CarRecord } from "@/types/carRecord.types";
import { nextServices, type NextService } from "./serviceSchedule";
import { MAINTENANCE, typeLabel } from "./recordKinds";

const URGENCY_COLOR: Record<NextService["urgency"], string> = {
  overdue: "text-error",
  soon: "text-warning",
  later: "text-text-primary",
};

interface NextServicesProps {
  records: CarRecord[];
  carMileage?: number | null;
}

/** When the car is due for its next service. */
export function NextServices({ records, carMileage }: NextServicesProps) {
  const services = nextServices(records, carMileage);
  if (!services.length) return null;

  return (
    <div className="rounded-lg border border-border bg-surface-2 p-3 text-sm">
      <h3 className="mb-2 flex items-center gap-2 font-semibold text-text-primary">
        <BellRing size={16} />
        შემდეგი სერვისი
      </h3>
      <ul className="space-y-1">
        {services.map(({ id, type, parts, urgency }) => (
          <li key={id} className="flex flex-wrap justify-between gap-x-3">
            <span className="text-text-secondary">
              {typeLabel(MAINTENANCE, type)}
            </span>
            <span className={cn("font-semibold", URGENCY_COLOR[urgency])}>
              {parts.join(" / ")}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
