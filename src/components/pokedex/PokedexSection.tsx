"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import PixelPanel from "@/components/ui/PixelPanel";
import FloatingBackground from "@/components/effects/FloatingBackground";

export default function PokedexSection() {
  const [scanning, setScanning] = useState(true);

  return (
    <SectionWrapper
      id="pokedex"
      eyebrow="DATABASE"
      title="Pokedex"
      subtitle="A resume entry is being compiled. Check back soon for the full data dump."
    >
      <FloatingBackground seed={7} />
      <PixelPanel accent className="max-w-lg mx-auto p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-6 h-6 rounded-full bg-accent-blue pixel-border" />
          <div className="w-3 h-3 rounded-full bg-type-fire" />
          <div className="w-3 h-3 rounded-full bg-type-grass" />
          <div className="w-3 h-3 rounded-full bg-type-electric" />
        </div>

        <div className="bg-background-deep pixel-corners-sm p-5 min-h-[200px] flex flex-col items-center justify-center gap-4 text-center">
          {scanning ? (
            <>
              <p className="font-retro text-xl sm:text-2xl text-foreground">
                Scanning Trainer Data...
              </p>
              <div className="h-5 w-full max-w-xs bg-panel pixel-corners-sm overflow-hidden border-2 border-line">
                <motion.div
                  className="h-full bg-accent-gold progress-stripes"
                  initial={{ width: "0%" }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 2.4, ease: "linear" }}
                  onAnimationComplete={() => setScanning(false)}
                />
              </div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-3"
            >
              <p className="font-pixel text-xs sm:text-sm text-accent-gold">ENTRY #???</p>
              <p className="font-retro text-xl sm:text-2xl text-foreground">No data found.</p>
              <p className="font-pixel text-[10px] sm:text-xs text-muted leading-relaxed">
                Resume / Pokedex Entry
                <br />
                New Version Coming Soon
              </p>
            </motion.div>
          )}
        </div>
      </PixelPanel>
    </SectionWrapper>
  );
}
