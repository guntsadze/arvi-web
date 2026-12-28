import type { RecordKind } from "./recordKinds";
import { RecordsPanel } from "./RecordsPanel";
import { useCarRecords } from "./useCarRecords";

interface RecordsSectionProps {
  carId: string;
  carMileage?: number | null;
  kind: RecordKind;
  canEdit: boolean;
  /** False where the title is already written above. */
  hasTitle?: boolean;
}

/** One kind of the car's records under its title. */
export function RecordsSection(props: RecordsSectionProps) {
  const { carId, carMileage, kind, canEdit, hasTitle = true } = props;
  const history = useCarRecords(carId, kind);

  if (history.records?.length === 0 && !canEdit) return null;

  return (
    <RecordsPanel
      history={history}
      carMileage={carMileage}
      kind={kind}
      canEdit={canEdit}
      heading={
        hasTitle && (
          <h2 className="text-lg font-bold text-text-primary">{kind.title}</h2>
        )
      }
    />
  );
}
