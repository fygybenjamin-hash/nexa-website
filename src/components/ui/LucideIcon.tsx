"use client";

import type { IconName } from "@/lib/icon-names";
import {
  BarChart3,
  Globe2,
  GraduationCap,
  LineChart,
  Search,
  ShieldCheck,
  Target,
  Users,
  type LucideIcon as LucideIconComponent,
} from "lucide-react";

const iconMap: Record<IconName, LucideIconComponent> = {
  Target,
  BarChart3,
  ShieldCheck,
  Globe2,
  LineChart,
  Users,
  Search,
  GraduationCap,
};

type Props = {
  name: IconName;
  className?: string;
};

export function LucideIcon({ name, className }: Props) {
  const Icon = iconMap[name];
  return <Icon className={className} />;
}
