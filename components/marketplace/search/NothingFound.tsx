import { SlidersHorizontal } from "lucide-react";

export function NothingFound() {
  return (
    <div className="flex flex-col items-center rounded-lg border border-dashed border-border bg-surface-1/20 py-20">
      <SlidersHorizontal size={48} className="mb-4 text-text-muted" />
      <p className="text-xl font-medium text-text-secondary">
        განცხადება ვერ მოიძებნა
      </p>
    </div>
  );
}
