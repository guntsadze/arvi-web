import { ArrowDownToLine, Plus, type LucideIcon } from "lucide-react";

interface AddCarTilesProps {
  onAddCar: () => void;
  /** Left out when no other garage has a car to bring over. */
  onParkVehicle?: () => void;
}

/** The owner's tiles for putting one more car into the garage. */
export function AddCarTiles({ onAddCar, onParkVehicle }: AddCarTilesProps) {
  return (
    <>
      <AddTile icon={Plus} label="ახალი მანქანა" onClick={onAddCar} />
      {onParkVehicle && (
        <AddTile
          icon={ArrowDownToLine}
          label="შემოყვანა"
          onClick={onParkVehicle}
        />
      )}
    </>
  );
}

interface AddTileProps {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
}

function AddTile({ icon: Icon, label, onClick }: AddTileProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex aspect-video w-32 shrink-0 flex-col items-center justify-center gap-1.5 self-start rounded-lg border-2 border-dashed border-border text-xs text-text-secondary transition-colors hover:border-text-muted hover:text-text-primary md:w-40"
    >
      <Icon size={18} />
      {label}
    </button>
  );
}
