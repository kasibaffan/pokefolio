"use client";

import { motion } from "framer-motion";
import PokeballIcon from "./PokeballIcon";

interface PokeballTransitionProps {
  onComplete?: () => void;
}

// Full-screen "ball open" flash used to transition from the intro into the site.
export default function PokeballTransition({ onComplete }: PokeballTransitionProps) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background-deep"
      exit={{ opacity: 0 }}
    >
      <motion.div
        initial={{ scale: 0.4 }}
        animate={{ scale: [0.4, 1.15, 1], rotate: [0, 12, -12, 0] }}
        transition={{ duration: 1.1, times: [0, 0.5, 0.8, 1], ease: "easeInOut" }}
      >
        <PokeballIcon size={120} />
      </motion.div>
      <motion.div
        className="absolute inset-0 bg-foreground"
        initial={{ clipPath: "circle(0% at 50% 50%)" }}
        animate={{ clipPath: "circle(150% at 50% 50%)" }}
        transition={{ duration: 0.55, delay: 1.05, ease: "easeIn" }}
        onAnimationComplete={onComplete}
      />
    </motion.div>
  );
}
