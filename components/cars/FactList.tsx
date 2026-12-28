import { cn } from "@/lib/utils";

interface FactListProps {
  facts: { label: string; value: string }[];
  /** Another arrangement of the lines. */
  className?: string;
}

/** What is known about a car, one line each. */
export const FactList = ({ facts, className }: FactListProps) => (
  <dl className={cn("space-y-2 text-sm", className)}>
    {facts.map(({ label, value }) => (
      <div key={label} className="flex justify-between gap-4">
        <dt className="text-text-secondary">{label}</dt>
        <dd className="min-w-0 text-right font-medium break-words">{value}</dd>
      </div>
    ))}
  </dl>
);
