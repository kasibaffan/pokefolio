import type { NavDestination } from "@/types";

// Order drives both the Adventure Map nav and the section order on the page.
export const navDestinations: NavDestination[] = [
  { id: "trainer-card", label: "Trainer Card", shortLabel: "Card" },
  { id: "champion-team", label: "Champion Team", shortLabel: "Team" },
  { id: "tm-vault", label: "Professor Oak's TM Vault", shortLabel: "TM Vault" },
  { id: "trainer-stats", label: "Trainer Stats", shortLabel: "Stats" },
  { id: "bag", label: "Bag", shortLabel: "Bag" },
  { id: "pokegear", label: "PokeGear", shortLabel: "PokeGear" },
  { id: "pokedex", label: "Pokedex", shortLabel: "Pokedex" },
];
