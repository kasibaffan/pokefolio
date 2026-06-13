"use client";

import { FiVolume2, FiVolumeX } from "react-icons/fi";
import { useAppStore } from "@/store/useAppStore";
import { navDestinations } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { useSound } from "@/hooks/useSound";
import PokeballIcon from "@/components/effects/PokeballIcon";

export default function AdventureMap() {
  const activeSection = useAppStore((s) => s.activeSection);
  const soundOn = useAppStore((s) => s.soundOn);
  const toggleSound = useAppStore((s) => s.toggleSound);
  const { play } = useSound();

  return (
    <nav
      aria-label="Adventure map navigation"
      className="hidden lg:flex fixed left-0 top-0 h-screen w-56 flex-col justify-between py-8 px-4 z-40 border-r border-line bg-background-deep/80 backdrop-blur-sm"
    >
      <div>
        <div className="flex items-center gap-2 mb-10 px-2">
          <PokeballIcon size={28} />
          <span className="font-pixel text-[10px] text-foreground leading-relaxed">
            ADVENTURE
            <br />
            MAP
          </span>
        </div>
        <ul className="space-y-2">
          {navDestinations.map((dest) => {
            const isActive = activeSection === dest.id;
            return (
              <li key={dest.id}>
                <a
                  href={`#${dest.id}`}
                  onClick={() => play("select")}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 pixel-corners-sm font-pixel text-[10px] transition-colors",
                    isActive
                      ? "bg-accent text-foreground"
                      : "text-muted hover:text-foreground hover:bg-panel-light"
                  )}
                >
                  <span
                    className={cn(
                      "w-2 h-2 rounded-full shrink-0",
                      isActive ? "bg-accent-gold animate-pulse" : "bg-line"
                    )}
                  />
                  <span className="truncate">{dest.shortLabel}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      <button
        onClick={() => {
          toggleSound();
          play("confirm");
        }}
        className="flex items-center gap-2 px-3 py-2 pixel-corners-sm font-pixel text-[10px] text-muted hover:text-foreground hover:bg-panel-light transition-colors"
      >
        {soundOn ? <FiVolume2 /> : <FiVolumeX />}
        Sound: {soundOn ? "ON" : "OFF"}
      </button>
    </nav>
  );
}
