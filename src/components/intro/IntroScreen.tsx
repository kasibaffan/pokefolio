"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import TypewriterText from "./TypewriterText";
import LoadingBar from "./LoadingBar";
import PokeballTransition from "@/components/effects/PokeballTransition";
import CaptureOrb from "@/components/effects/CaptureOrb";

const DIALOGUE: string[] = [
  "Hello there!",
  "Welcome to the world of Software Engineering!",
  "My name is Professor Oak.",
  "People call me the AI Professor.",
  "This world is inhabited by creatures known as Projects.",
  "Some people use them to solve problems.",
  "Others use them to build the future.",
  "Today, you will meet one such trainer...",
];

const SESSION_KEY = "trainer-intro-seen";

type Phase = "dialogue" | "loading" | "transition" | "hidden";

interface IntroScreenProps {
  onFinish: () => void;
}

export default function IntroScreen({ onFinish }: IntroScreenProps) {
  const [phase, setPhase] = useState<Phase>("dialogue");
  const [lineIndex, setLineIndex] = useState(0);
  const advanceTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // One-time check of a browser-only API on mount to skip a repeat intro.
    if (typeof window !== "undefined" && sessionStorage.getItem(SESSION_KEY)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPhase("hidden");
      onFinish();
    }
    return () => {
      if (advanceTimeout.current) clearTimeout(advanceTimeout.current);
    };
  }, [onFinish]);

  const handleLineDone = useCallback(() => {
    advanceTimeout.current = setTimeout(() => {
      setLineIndex((i) => {
        if (i < DIALOGUE.length - 1) return i + 1;
        setPhase("loading");
        return i;
      });
    }, 850);
  }, []);

  const skipIntro = useCallback(() => {
    if (advanceTimeout.current) clearTimeout(advanceTimeout.current);
    setPhase("transition");
  }, []);

  const finish = useCallback(() => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem(SESSION_KEY, "1");
    }
    onFinish();
    setPhase("hidden");
  }, [onFinish]);

  return (
    <AnimatePresence>
      {phase !== "hidden" && (
        <motion.div
          className="fixed inset-0 z-[150] bg-background-deep flex flex-col items-center justify-center px-4 scanlines bg-grid"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          {phase !== "transition" && (
            <button
              type="button"
              onClick={skipIntro}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 font-pixel text-[9px] sm:text-[10px] text-muted hover:text-accent-gold transition-colors underline underline-offset-4"
            >
              Skip Intro »
            </button>
          )}

          {phase === "dialogue" && (
            <>
              <div className="mb-6 sm:mb-8">
                <CaptureOrb className="w-32 h-32 sm:w-48 sm:h-48" />
              </div>
              <div className="dialog-box pixel-corners w-full max-w-xl px-6 py-5 min-h-[150px] flex flex-col">
                <p className="font-pixel text-[10px] text-accent-gold mb-3">PROF. OAK</p>
                <TypewriterText
                  key={lineIndex}
                  text={DIALOGUE[lineIndex]}
                  speed={32}
                  className="font-retro text-2xl sm:text-3xl leading-relaxed text-foreground"
                  onDone={handleLineDone}
                />
              </div>
              <div className="font-pixel text-[9px] text-muted mt-4">
                {lineIndex + 1} / {DIALOGUE.length}
              </div>
            </>
          )}

          {phase === "loading" && (
            <div className="w-full max-w-xl animate-pop-in">
              <LoadingBar
                label="Loading Trainer Data..."
                duration={2.2}
                onComplete={() => setPhase("transition")}
              />
            </div>
          )}

          {phase === "transition" && <PokeballTransition onComplete={finish} />}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
