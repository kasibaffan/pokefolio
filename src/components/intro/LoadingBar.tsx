"use client";

import { motion } from "framer-motion";

interface LoadingBarProps {
  label: string;
  duration?: number;
  onComplete?: () => void;
}

export default function LoadingBar({ label, duration = 2, onComplete }: LoadingBarProps) {
  return (
    <div className="w-full max-w-md mx-auto text-center">
      <p className="font-retro text-xl sm:text-2xl text-foreground mb-4">{label}</p>
      <div className="h-5 w-full bg-background-deep pixel-corners-sm overflow-hidden border-2 border-line">
        <motion.div
          className="h-full bg-accent-gold progress-stripes"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration, ease: "linear" }}
          onAnimationComplete={onComplete}
        />
      </div>
    </div>
  );
}
