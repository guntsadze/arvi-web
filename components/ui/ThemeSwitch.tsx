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
    <div
      role="group"
      aria-label="ფერები"
      className="flex gap-1 rounded-md border border-border bg-background p-1"
    >
      {THEMES.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          onClick={() => setTheme(value)}
          aria-pressed={theme === value}
          className={cn(
            "flex flex-1 items-center justify-center gap-1 rounded-sm px-1.5 py-1 text-[11px] font-bold transition-colors",
            theme === value
              ? "bg-highlight text-background"
              : "text-text-secondary hover:text-text-primary",
          )}
        >
          <Icon size={13} aria-hidden />
          {label}
        </button>
      ))}
    </div>
  );
}
