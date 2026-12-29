"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { toast } from "sonner";

/** Greets someone whose deleted account came back (`?restored=true`). */
export function RestoredNotice() {
  const isRestored = useSearchParams().get("restored") === "true";
  const pathname = usePathname();

  useEffect(() => {
    if (!isRestored) return;
    toast.success("კეთილი იყოს დაბრუნება! თქვენი ანგარიში აღდგენილია");
    window.history.replaceState(null, "", pathname);
  }, [isRestored, pathname]);

  return null;
}
