"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import PokeballIcon from "./PokeballIcon";
import { cn } from "@/lib/utils";

const CaptureOrbCanvas = dynamic(() => import("./CaptureOrbCanvas"), {
  ssr: false,
  loading: () => null,
});

interface CaptureOrbProps {
  className?: string;
}

export default function CaptureOrb({ className }: CaptureOrbProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return (
      <div className={cn("flex items-center justify-center", className)}>
        <PokeballIcon size={160} className="animate-float-slow" />
      </div>
    );
  }

  return (
    <div className={cn(className)}>
      <CaptureOrbCanvas />
    </div>
  );
}
