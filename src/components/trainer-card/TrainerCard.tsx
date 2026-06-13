"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { trainer } from "@/data/trainer";
import PokeballIcon from "@/components/effects/PokeballIcon";
import { useSound } from "@/hooks/useSound";

export default function TrainerCard() {
  const [flipped, setFlipped] = useState(false);
  const { play } = useSound();

  const handleFlip = () => {
    setFlipped((f) => !f);
    play("confirm");
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div
        className="relative w-full max-w-md h-[360px] sm:h-[400px] [perspective:1200px] cursor-pointer"
        onClick={handleFlip}
        role="button"
        tabIndex={0}
        aria-label="Flip trainer card"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") handleFlip();
        }}
      >
        <motion.div
          className="relative w-full h-full [transform-style:preserve-3d]"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        >
          {/* Front */}
          <div className="absolute inset-0 [backface-visibility:hidden] pixel-corners pixel-border-accent bg-panel p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <span className="font-pixel text-[10px] text-accent-gold">TRAINER CARD</span>
              <PokeballIcon size={24} />
            </div>

            <div className="flex-1 flex flex-col items-center justify-center gap-4">
              <div className="relative w-32 h-32 sm:w-36 sm:h-36 pixel-corners overflow-hidden pixel-border">
                <Image
                  src="/images/trainer.jpg"
                  alt={trainer.name}
                  fill
                  sizes="144px"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="text-center">
                <p className="font-pixel text-base sm:text-lg text-foreground">{trainer.name}</p>
                <p className="font-retro text-lg text-accent-gold mt-1">{trainer.trainerClass}</p>
              </div>
            </div>

            <p className="font-pixel text-[9px] text-muted text-center mt-2">
              Tap card to view status »
            </p>
          </div>

          {/* Back */}
          <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] pixel-corners pixel-border bg-panel p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <span className="font-pixel text-[10px] text-accent-gold">STATUS</span>
              <PokeballIcon size={24} />
            </div>

            <dl className="space-y-3 font-retro text-lg sm:text-xl flex-1">
              <div className="flex justify-between border-b border-line pb-2">
                <dt className="text-muted">Name</dt>
                <dd className="text-foreground text-right">{trainer.name}</dd>
              </div>
              <div className="flex justify-between border-b border-line pb-2">
                <dt className="text-muted">Age</dt>
                <dd className="text-foreground">{trainer.age}</dd>
              </div>
              <div className="flex justify-between border-b border-line pb-2">
                <dt className="text-muted">Studying</dt>
                <dd className="text-foreground">{trainer.studying}</dd>
              </div>
              <div className="flex justify-between border-b border-line pb-2">
                <dt className="text-muted">University</dt>
                <dd className="text-foreground text-right">{trainer.university}</dd>
              </div>
              <div className="flex justify-between border-b border-line pb-2">
                <dt className="text-muted">Class</dt>
                <dd className="text-foreground">{trainer.trainerClass}</dd>
              </div>
            </dl>

            <p className="font-retro text-base sm:text-lg text-accent-blue text-center mt-3 italic">
              &ldquo;{trainer.motto}&rdquo;
            </p>

            <p className="font-pixel text-[9px] text-muted text-center mt-3">
              « Tap card to flip back
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
