"use client";

import { useState } from "react";
import IntroScreen from "@/components/intro/IntroScreen";
import AdventureMap from "@/components/nav/AdventureMap";
import MobileNavBar from "@/components/nav/MobileNavBar";
import TrainerCardSection from "@/components/trainer-card/TrainerCardSection";
import ChampionTeamSection from "@/components/champion-team/ChampionTeamSection";
import TMVaultSection from "@/components/tm-vault/TMVaultSection";
import TrainerStatsSection from "@/components/trainer-stats/TrainerStatsSection";
import BagSection from "@/components/bag/BagSection";
import PokeGearSection from "@/components/pokegear/PokeGearSection";
import PokedexSection from "@/components/pokedex/PokedexSection";
import { navDestinations } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useEasterEggs } from "@/hooks/useEasterEggs";

const SECTION_IDS = navDestinations.map((dest) => dest.id);

export default function Home() {
  const [introDone, setIntroDone] = useState(false);

  useActiveSection(SECTION_IDS);
  useEasterEggs();

  return (
    <>
      <IntroScreen onFinish={() => setIntroDone(true)} />
      <AdventureMap />
      <MobileNavBar />
      <main
        className={`flex-1 lg:pl-56 pb-20 lg:pb-0 transition-opacity duration-700 ${
          introDone ? "opacity-100" : "opacity-0"
        }`}
      >
        <TrainerCardSection />
        <ChampionTeamSection />
        <TMVaultSection />
        <TrainerStatsSection />
        <BagSection />
        <PokeGearSection />
        <PokedexSection />
      </main>
    </>
  );
}
