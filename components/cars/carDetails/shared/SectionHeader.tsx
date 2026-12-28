import React from "react";
import { LucideIcon } from "lucide-react";

interface SectionHeaderProps {
  icon?: LucideIcon;
  title: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  icon: Icon,
  title,
}) => (
  <h3 className="text-text-secondary text-sm mb-4 flex items-center gap-2">
    {Icon && <Icon size={14} />}
    {title}
  </h3>
);
