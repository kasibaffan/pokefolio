import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Achievement } from "@/types";

interface AppState {
  soundOn: boolean;
  toggleSound: () => void;

  activeSection: string;
  setActiveSection: (id: string) => void;

  unlockedAchievements: string[];
  toastQueue: Achievement[];
  unlockAchievement: (achievement: Achievement) => void;
  popToast: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      soundOn: false,
      toggleSound: () => set((s) => ({ soundOn: !s.soundOn })),

      activeSection: "trainer-card",
      setActiveSection: (id) => set({ activeSection: id }),

      unlockedAchievements: [],
      toastQueue: [],
      unlockAchievement: (achievement) => {
        if (get().unlockedAchievements.includes(achievement.id)) return;
        set((s) => ({
          unlockedAchievements: [...s.unlockedAchievements, achievement.id],
          toastQueue: [...s.toastQueue, achievement],
        }));
      },
      popToast: () => set((s) => ({ toastQueue: s.toastQueue.slice(1) })),
    }),
    {
      name: "trainer-portfolio-store",
      partialize: (state) => ({
        soundOn: state.soundOn,
        unlockedAchievements: state.unlockedAchievements,
      }),
    }
  )
);
