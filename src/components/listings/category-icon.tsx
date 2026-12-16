import { Home, Shirt, Tent, Wrench, type LucideIcon } from "lucide-react";
import type { CategoryIcon as CategoryIconName } from "@/types/marketplace";

const iconMap: Record<CategoryIconName, LucideIcon> = {
  wrench: Wrench,
  shirt: Shirt,
  home: Home,
  tent: Tent,
};

export function CategoryIcon({ icon, className }: { icon: CategoryIconName; className?: string }) {
  const Icon = iconMap[icon] ?? Wrench;
  return <Icon className={className} aria-hidden="true" />;
}
