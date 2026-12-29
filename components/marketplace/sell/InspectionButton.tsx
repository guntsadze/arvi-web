import { ArrowLeft, CircleCheck, ClipboardCheck } from "lucide-react";
import { useFormContext, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { hasAnswers } from "../inspection/inspectionValues";
import type { SellCarForm } from "./useSellCar";

interface InspectionButtonProps {
  isOpen: boolean;
  onClick: () => void;
}

/** Opens the car's condition and goes back. It blinks until something is filled there. */
export function InspectionButton({ isOpen, onClick }: InspectionButtonProps) {
  const { control } = useFormContext<SellCarForm>();
  const isFilled = hasAnswers(useWatch({ control, name: "inspection" }));

  if (isOpen) {
    return (
      <Button variant="secondary" onClick={onClick}>
        <ArrowLeft size={16} />
        უკან
      </Button>
    );
  }

  const Icon = isFilled ? CircleCheck : ClipboardCheck;
  return (
    <Button
      variant="secondary"
      onClick={onClick}
      className={cn("border-primary", !isFilled && "blink")}
    >
      <Icon size={16} className="text-primary" />
      ტექნიკური დეტალები
    </Button>
  );
}
