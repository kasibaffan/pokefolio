"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { BagItemData } from "@/types";
import PixelPanel from "@/components/ui/PixelPanel";

interface BagItemProps {
  item: BagItemData;
}

export default function BagItem({ item }: BagItemProps) {
  const [hovered, setHovered] = useState(false);
  const Icon = item.icon;

  return (
    <div
      className="relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      tabIndex={0}
    >
      <PixelPanel className="p-3 sm:p-4 flex flex-col items-center justify-center gap-2 aspect-square cursor-default transition-colors hover:pixel-border-accent">
        <Icon size={26} className="text-foreground" />
        <p className="font-pixel text-[8px] text-muted text-center leading-relaxed">
          {item.name}
        </p>
      </PixelPanel>

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-44 sm:w-52 z-30 dialog-box pixel-corners-sm px-3 py-2 text-center pointer-events-none"
          >
            <p className="font-retro text-sm sm:text-base text-foreground leading-snug">
              {item.flavorText}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
