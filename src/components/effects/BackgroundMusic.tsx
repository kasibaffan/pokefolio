"use client";

import { useEffect, useRef } from "react";
import { useAppStore } from "@/store/useAppStore";

// Loops /sounds/theme.wav while the sound toggle is on.
export default function BackgroundMusic() {
  const soundOn = useAppStore((s) => s.soundOn);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) {
      const audio = new Audio("/sounds/theme.wav");
      audio.loop = true;
      audio.volume = 0.18;
      audioRef.current = audio;
    }

    const audio = audioRef.current;
    if (soundOn) {
      void audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, [soundOn]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  return null;
}
