import { Button } from "@/components/ui/Button";

interface LoadFailedProps {
  message: string;
  onRetry: () => void;
}

export function LoadFailed({ message, onRetry }: LoadFailedProps) {
  return (
    <div className="flex flex-col items-center gap-4 py-12">
      <p className="text-sm text-error">{message}</p>
      <Button variant="secondary" onClick={onRetry}>
        თავიდან ცდა
      </Button>
    </div>
  );
}
