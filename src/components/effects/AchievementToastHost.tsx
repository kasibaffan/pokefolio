"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { useAppStore } from "@/store/useAppStore";
import PokeballIcon from "./PokeballIcon";

export default function AchievementToastHost() {
  const toast = useAppStore((s) => s.toastQueue[0]);
  const popToast = useAppStore((s) => s.popToast);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => popToast(), 4200);
    return () => clearTimeout(timer);
  }, [toast, popToast]);

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[200] w-[92%] max-w-md pointer-events-none">
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="dialog-box pixel-corners px-4 py-3 flex items-center gap-3"
          >
            <PokeballIcon size={28} className="animate-pokeball-shake shrink-0" />
            <div>
              <p className="font-pixel text-[9px] text-accent-gold mb-1">{toast.title}</p>
              <p className="font-retro text-base text-foreground/90 leading-snug">
                {toast.description}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
