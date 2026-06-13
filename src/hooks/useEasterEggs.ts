"use client";

import { useEffect, useRef } from "react";
import { useAppStore } from "@/store/useAppStore";
import { achievements } from "@/data/achievements";
import { navDestinations } from "@/data/navigation";

// Classic Konami code -> unlocks the "secret move" achievement.
const SECRET_SEQUENCE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export function useEasterEggs() {
  const unlockAchievement = useAppStore((s) => s.unlockAchievement);
  const activeSection = useAppStore((s) => s.activeSection);
  const keyBuffer = useRef<string[]>([]);
  const visitedSections = useRef<Set<string>>(new Set());

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      const next = [...keyBuffer.current, key].slice(-SECRET_SEQUENCE.length);
      keyBuffer.current = next;

      if (next.length === SECRET_SEQUENCE.length && next.every((k, i) => k === SECRET_SEQUENCE[i])) {
        unlockAchievement(achievements.secretCode);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [unlockAchievement]);

  useEffect(() => {
    if (!activeSection) return;

    visitedSections.current.add(activeSection);

    if (activeSection === "champion-team") {
      unlockAchievement(achievements.recruiter);
    }

    if (visitedSections.current.size === navDestinations.length) {
      unlockAchievement(achievements.explorer);
    }
  }, [activeSection, unlockAchievement]);
}
