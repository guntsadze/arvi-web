import { Check } from "lucide-react";
import { useFormContext, useWatch } from "react-hook-form";
import type { Inspection } from "@/types/inspection.types";
import type { InspectionSection } from "./inspectionSections";
import { countAnswers } from "./inspectionValues";

/** How much about a part is answered, in the form around it. */
export function AnswerCount({ section }: { section: InspectionSection }) {
  const { control } = useFormContext<{ inspection: Inspection }>();
  const inspection = useWatch({ control, name: "inspection" });
  const { answered, asked } = countAnswers(section, inspection);

  if (answered === asked)
    return <Check size={16} strokeWidth={3} aria-label="შევსებულია" />;
  return (
    <span className="tabular-nums">
      {answered}/{asked}
    </span>
  );
}
