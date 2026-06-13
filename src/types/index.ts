import type { IconType } from "react-icons";

export type PokemonTypeName =
  | "normal"
  | "fire"
  | "water"
  | "grass"
  | "electric"
  | "psychic"
  | "fighting"
  | "ghost"
  | "steel";

export interface Ability {
  name: string;
  description: string;
}

export interface EvolutionStage {
  stage: string;
  title: string;
  description: string;
  unlocked: boolean;
}

export interface Project {
  id: string;
  name: string;
  type: PokemonTypeName;
  ability: Ability;
  description: string;
  techStack: string[];
  github: string;
  liveDemo: string | null;
  evolution: EvolutionStage[];
}

export type Rarity = "Common" | "Uncommon" | "Rare" | "Legendary";

export interface Certificate {
  id: string;
  tmNumber: string;
  name: string;
  issuer: string;
  type: PokemonTypeName;
  rarity: Rarity;
  skillLearned: string;
  viewCertificate: string | null;
}

export interface StatBlock {
  key: "hp" | "attack" | "spAttack" | "defense" | "spDefense" | "speed";
  label: string;
  shortLabel: string;
  value: number;
  description: string;
  skills: string[];
}

export interface BagItemData {
  id: string;
  name: string;
  icon: IconType;
  category: "language" | "ml" | "data" | "cloud" | "tooling";
  flavorText: string;
}

export interface ContactInfo {
  gmail: string;
  github: string;
  linkedin: string | null;
  phone: string | null;
}

export interface TrainerInfo {
  name: string;
  age: string;
  studying: string;
  university: string;
  trainerClass: string;
  hometown: string;
  motto: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
}

export interface NavDestination {
  id: string;
  label: string;
  shortLabel: string;
}
