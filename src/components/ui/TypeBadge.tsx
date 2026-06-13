import type { PokemonTypeName } from "@/types";
import { cn, typeColorClasses } from "@/lib/utils";

interface TypeBadgeProps {
  type: PokemonTypeName;
  className?: string;
}

export default function TypeBadge({ type, className }: TypeBadgeProps) {
  const colors = typeColorClasses[type] ?? typeColorClasses.normal;
  return (
    <span
      className={cn(
        "font-pixel text-[9px] sm:text-[10px] uppercase tracking-wider px-2 py-1 pixel-corners-sm",
        colors.bg,
        colors.text,
        className
      )}
    >
      {type}
    </span>
  );
}
