import { Car } from "lucide-react";

export const NoCars = () => (
  <div className="flex flex-col items-center gap-3 py-20 text-text-secondary">
    <Car size={48} />
    <p className="text-sm">მანქანები ჯერ არ არის</p>
  </div>
);
