"use client";

import { useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { useOpenItem } from "@/hooks/useOpenItem";
import { useUnlistedItem } from "@/hooks/useUnlistedItem";
import { carsService } from "@/services/cars/cars.service";
import { CarPanel } from "./CarPanel";

/** The car of the address (`?car=…`) in the side panel. One per page. */
export function OpenCarPanel() {
  const { openId, close } = useOpenItem("car");
  const { item, error } = useUnlistedItem(
    openId,
    (id) => carsService.getCarDetails(id),
    "მანქანა ვერ ჩაიტვირთა",
  );

  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);

  return (
    <AnimatePresence>
      {openId && item?.id === openId && <CarPanel car={item} onClose={close} />}
    </AnimatePresence>
  );
}
