import PokeballIcon from "./PokeballIcon";
import { cn } from "@/lib/utils";

interface FloatingBackgroundProps {
  className?: string;
  seed?: number;
}

// Decorative floating shapes for section backgrounds. Place inside a
// `relative` container; this renders absolutely-positioned, pointer-events-none.
export default function FloatingBackground({ className, seed = 0 }: FloatingBackgroundProps) {
  const offset = seed * 13;
  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none -z-10", className)}>
      <PokeballIcon
        size={56}
        className="absolute opacity-10 animate-float-slow"
        style={{ left: `${(8 + offset) % 90}%`, top: "12%" } as React.CSSProperties}
      />
      <div
        className="absolute w-10 h-10 rounded-sm bg-accent-blue/10 animate-float"
        style={{ left: `${(70 + offset) % 90}%`, top: "60%" }}
      />
      <div
        className="absolute w-6 h-6 rounded-sm bg-type-grass/10 animate-float-slow"
        style={{ left: `${(40 + offset) % 90}%`, top: "75%" }}
      />
      <PokeballIcon
        size={36}
        className="absolute opacity-10 animate-float"
        style={{ right: `${(15 + offset) % 80}%`, top: "30%" } as React.CSSProperties}
      />
    </div>
  );
}
