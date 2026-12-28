import type { UseFormReturn } from "react-hook-form";
import { Button } from "@/components/ui/Button";

interface InlineEditFormProps {
  form: UseFormReturn<{ content: string }>;
  onSubmit: (data: { content: string }) => void;
  onCancel: () => void;
}

/** Changes the comment's text where it stands. */
export function InlineEditForm(props: InlineEditFormProps) {
  const { form, onSubmit, onCancel } = props;

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="mt-1 space-y-2">
      <textarea
        {...form.register("content")}
        rows={2}
        autoFocus
        aria-label="კომენტარი"
        className="field-sizing-content max-h-52 w-full resize-none rounded-md border border-border bg-surface-2 px-3 py-2 text-base text-text-primary focus:border-text-muted focus:outline-none"
      />
      <div className="flex gap-2">
        <Button type="submit" size="sm">
          შენახვა
        </Button>
        <Button type="button" size="sm" variant="secondary" onClick={onCancel}>
          გაუქმება
        </Button>
      </div>
    </form>
  );
}
