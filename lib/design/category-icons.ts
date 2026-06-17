import {
  HeartPulse,
  Wrench,
  Ruler,
  ConciergeBell,
  Briefcase,
  type LucideIcon,
} from "lucide-react";
import type { CategoryKey } from "@/lib/design/tokens";

export const CATEGORY_ICON: Record<CategoryKey, LucideIcon> = {
  healthcare: HeartPulse,
  trades: Wrench,
  engineering: Ruler,
  services: ConciergeBell,
  other: Briefcase,
};
