import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export type AdminSectionTabItem = {
  value: string;
  label: string;
  icon?: LucideIcon;
  count?: number;
  content: ReactNode;
};
