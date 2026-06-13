import type { Achievement } from "@/types";

// Easter-egg achievements, unlocked via src/hooks and effects components.
export const achievements: Record<string, Achievement> = {
  recruiter: {
    id: "recruiter",
    title: "A wild Recruiter appeared!",
    description: "Kasib sent out Neural Architecture Inventor! It's super effective!",
  },
  secretCode: {
    id: "secretCode",
    title: "Secret move unlocked!",
    description: "You found the hidden Trainer Code. +1 Curiosity stat.",
  },
  explorer: {
    id: "explorer",
    title: "Region cleared!",
    description: "You explored every part of this world. Champion behavior.",
  },
};
