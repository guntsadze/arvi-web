import { ArrowDownToLine, Plus, type LucideIcon } from "lucide-react";

interface FreePlaceProps {
  onAddCar: () => void;
  /** Left out when no other garage has a car to bring over. */
  onParkVehicle?: () => void;
}

/** The empty place after the owner's last car, where one more can go. */
export function FreePlace({ onAddCar, onParkVehicle }: FreePlaceProps) {
  return (
    <div className="flex h-full divide-x-2 divide-dashed divide-text-muted rounded-lg border-2 border-dashed border-text-muted">
      <Way icon={Plus} label="ახალი მანქანა" onClick={onAddCar} />
      {onParkVehicle && (
        <Way
          icon={ArrowDownToLine}
          label="სხვა გარაჟიდან"
          onClick={onParkVehicle}
        />
      )}
    </div>
  );
}

interface WayProps {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
}

function Way({ icon: Icon, label, onClick }: WayProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-1 flex-col items-center justify-center gap-3 text-text-secondary transition-colors hover:bg-surface-1 hover:text-text-primary"
    >
      {/* At the side everything shrinks, so there the icon alone grows. */}
      <Icon
        className="h-14 w-14 in-[[inert]]:h-28 in-[[inert]]:w-28 md:h-20 md:w-20 md:in-[[inert]]:h-36 md:in-[[inert]]:w-36"
        strokeWidth={1.25}
      />
      <span className="in-[[inert]]:hidden">{label}</span>
    </button>
  );
}
