import { useEffect, useRef, useState, type ReactNode } from "react";
import { useFormState, useWatch, type Control } from "react-hook-form";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CarFormValues } from "@/types/carForm.types";

interface FormSectionProps {
  control: Control<CarFormValues>;
  title: string;
  /** The fields inside. A mistake in one of them opens the section. */
  fields: (keyof CarFormValues)[];
  /** What the closed section says about its values. */
  summarize?: (
    values: Partial<CarFormValues>,
  ) => (string | false | undefined)[];
  startsOpen?: boolean;
  children: ReactNode;
}

/** A part of the car form that folds away. */
export function FormSection(props: FormSectionProps) {
  // The form changes its errors in place, so a remembered result would be old.
  "use no memo";

  const { control, title, fields, summarize, startsOpen, children } = props;
  const [isOpen, setIsOpen] = useState(startsOpen ?? false);
  const { errors } = useFormState({ control });
  const values = useWatch({ control });
  const section = useRef<HTMLElement>(null);

  const hasMistake = fields.some((field) => errors[field]);
  const summary = summarize?.(values).filter(Boolean).join(" · ");

  // It stays open after the mistake is fixed, or it would fold while typing.
  if (hasMistake && !isOpen) setIsOpen(true);

  useEffect(() => {
    if (hasMistake) section.current?.scrollIntoView({ block: "nearest" });
  }, [hasMistake]);

  return (
    <section ref={section}>
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center gap-3 rounded-md py-2 text-left"
      >
        <span className="shrink-0 font-semibold text-text-primary">
          {title}
        </span>
        <span className="min-w-0 flex-1 truncate text-right text-sm text-text-secondary">
          {!isOpen && (summary || "ცარიელი")}
        </span>
        <ChevronDown
          size={18}
          className={cn(
            "shrink-0 text-text-secondary transition-transform",
            isOpen && "rotate-180",
          )}
        />
      </button>
      {/* Hidden and not removed: the form checks only the fields on the page. */}
      <div hidden={!isOpen} className="pt-2 pb-3">
        {children}
      </div>
    </section>
  );
}
