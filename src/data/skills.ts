import type { StatBlock } from "@/types";

// Creative mapping of real skills onto classic Pokemon stats.
// Tune "value" (0-100) any time -- it only drives the hex chart visuals.
export const trainerStats: StatBlock[] = [
  {
    key: "hp",
    label: "HP - Foundation",
    shortLabel: "HP",
    value: 88,
    description: "The bedrock stats every move is built on.",
    skills: ["Python", "Data Structures", "Algorithms"],
  },
  {
    key: "attack",
    label: "Attack - ML Power",
    shortLabel: "ATK",
    value: 82,
    description: "Raw modeling power for classic machine learning.",
    skills: ["Machine Learning", "Random Forest", "Scikit-learn"],
  },
  {
    key: "spAttack",
    label: "Sp. Atk - Deep Learning",
    shortLabel: "SP.ATK",
    value: 90,
    description: "Heavy-hitting deep learning & AI engineering.",
    skills: ["Artificial Intelligence Engineering", "TensorFlow", "PyTorch"],
  },
  {
    key: "defense",
    label: "Defense - Data Handling",
    shortLabel: "DEF",
    value: 80,
    description: "Solid footing for wrangling and storing data.",
    skills: ["NumPy", "Pandas", "Database Management"],
  },
  {
    key: "spDefense",
    label: "Sp. Def - Analytical Depth",
    shortLabel: "SP.DEF",
    value: 78,
    description: "Withstands messy, unstructured problems.",
    skills: ["Natural Language Processing", "LSTM", "Data Analytics"],
  },
  {
    key: "speed",
    label: "Speed - Deploy Agility",
    shortLabel: "SPD",
    value: 75,
    description: "Gets models from notebook to the real world, fast.",
    skills: ["SQL", "Cloud Computing", "DevOps"],
  },
];
