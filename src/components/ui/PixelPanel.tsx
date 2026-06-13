import type { ReactNode, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface PixelPanelProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  accent?: boolean;
  className?: string;
}

export default function PixelPanel({
  children,
  accent = false,
  className,
  ...rest
}: PixelPanelProps) {
  return (
    <div
      className={cn(
        "pixel-corners bg-panel",
        accent ? "pixel-border-accent" : "pixel-border",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
