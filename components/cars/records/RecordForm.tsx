import { useState, type FormEvent } from "react";
import { format } from "date-fns";
import { Button } from "@/components/ui/Button";
import { DateInput } from "@/components/ui/DateInput";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import type { NewCarRecord, RecordKind } from "./recordKinds";

interface RecordFormProps {
  kind: RecordKind;
  onAdd: (record: NewCarRecord) => Promise<boolean>;
}

/** Today as a date input wants it, in the visitor's own time zone. */
const today = () => format(new Date(), "yyyy-MM-dd");

/** Adds one modification or service visit. */
export function RecordForm({ kind, onAdd }: RecordFormProps) {
  const [type, setType] = useState(kind.types[0].value);
  const [title, setTitle] = useState("");
  const [cost, setCost] = useState("");
  const [date, setDate] = useState(today);
  const [isAdding, setIsAdding] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setIsAdding(true);
    const isAdded = await onAdd({
      type,
      title: title.trim(),
      cost: cost ? Number(cost) : undefined,
      serviceDate: kind.hasDate && date ? date : undefined,
    });
    setIsAdding(false);
    if (!isAdded) return;
    setTitle("");
    setCost("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <Select
        label="ტიპი"
        options={[...kind.types]}
        value={type}
        onChange={(event) => setType(event.target.value)}
      />
      <Input
        label="დასახელება"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <Input
        label="ღირებულება (₾)"
        type="number"
        min={0}
        step="any"
        value={cost}
        onChange={(event) => setCost(event.target.value)}
      />
      {kind.hasDate && (
        <DateInput
          label="თარიღი"
          max={today()}
          value={date}
          onChange={(event) => setDate(event.target.value)}
        />
      )}
      <Button
        type="submit"
        isLoading={isAdding}
        disabled={!title.trim()}
        className="w-full"
      >
        დამატება
      </Button>
    </form>
  );
}
