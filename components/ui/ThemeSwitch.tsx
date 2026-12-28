"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

const THEMES = [
  { value: "light", label: "ღია", Icon: Sun },
  { value: "dark", label: "მუქი", Icon: Moon },
  { value: "system", label: "სისტემის", Icon: Monitor },
];

/** Light, dark, or whatever the device uses. The choice is kept in the browser. */
export function ThemeSwitch() {
  const { theme, setTheme } = useTheme();

  return (
    <div role="group" aria-label="ფერები" className="flex shrink-0">
      {THEMES.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          onClick={() => setTheme(value)}
          aria-pressed={theme === value}
          aria-label={label}
          title={label}
          className={cn(
            "flex h-8 w-7 items-center justify-center rounded-md transition-colors",
            theme === value
              ? "bg-surface-2 text-text-primary"
              : "text-text-secondary hover:text-text-primary",
          )}
        >
          <Icon size={17} />
        </button>
      ))}
    </div>
  );
}
