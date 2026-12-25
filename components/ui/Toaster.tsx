"use client";

import { useTheme } from "next-themes";
import { Toaster as SonnerToaster, type ToasterProps } from "sonner";

/** Notifications in the colours of the chosen theme. */
export function Toaster() {
  const { theme } = useTheme();
  return <SonnerToaster theme={theme as ToasterProps["theme"]} richColors />;
}
