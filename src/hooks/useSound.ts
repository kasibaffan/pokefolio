"use client";

import { useCallback, useRef } from "react";
import { useAppStore } from "@/store/useAppStore";

export type SoundName = "select" | "confirm" | "transition" | "achievement";

// Drop matching .mp3 files into public/sounds/ to enable each effect.
// Missing files fail silently, so the site works fine without them.
const soundFiles: Record<SoundName, string> = {
  select: "/sounds/select.mp3",
  confirm: "/sounds/confirm.mp3",
  transition: "/sounds/transition.mp3",
  achievement: "/sounds/achievement.mp3",
};

export function useSound() {
  const soundOn = useAppStore((s) => s.soundOn);
  const cache = useRef<Partial<Record<SoundName, HTMLAudioElement>>>({});

  const play = useCallback(
    (name: SoundName) => {
      if (!soundOn || typeof window === "undefined") return;
      try {
        let audio = cache.current[name];
        if (!audio) {
          audio = new Audio(soundFiles[name]);
          audio.volume = 0.4;
          cache.current[name] = audio;
        }
        const instance = audio.cloneNode(true) as HTMLAudioElement;
        instance.volume = audio.volume;
        void instance.play().catch(() => {});
      } catch {
        // Missing or unsupported audio file -- no-op.
      }
    },
    [soundOn]
  );

  return { play, soundOn };
}
