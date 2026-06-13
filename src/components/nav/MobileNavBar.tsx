"use client";

import { FiVolume2, FiVolumeX } from "react-icons/fi";
import { useAppStore } from "@/store/useAppStore";
import { navDestinations } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { useSound } from "@/hooks/useSound";

export default function MobileNavBar() {
  const activeSection = useAppStore((s) => s.activeSection);
  const soundOn = useAppStore((s) => s.soundOn);
  const toggleSound = useAppStore((s) => s.toggleSound);
  const { play } = useSound();

  return (
    <nav
      aria-label="Adventure map navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-background-deep/90 backdrop-blur-sm border-t border-line"
    >
      <ul className="flex overflow-x-auto scrollbar-pixel gap-1 px-2 py-2">
        {navDestinations.map((dest) => {
          const isActive = activeSection === dest.id;
          return (
            <li key={dest.id} className="shrink-0">
              <a
                href={`#${dest.id}`}
                onClick={() => play("select")}
                className={cn(
                  "flex flex-col items-center px-3 py-1.5 pixel-corners-sm font-pixel text-[8px] whitespace-nowrap transition-colors",
                  isActive ? "bg-accent text-foreground" : "text-muted"
                )}
              >
                {dest.shortLabel}
              </a>
            </li>
          );
        })}
        <li className="shrink-0">
          <button
            onClick={() => {
              toggleSound();
              play("confirm");
            }}
            aria-label="Toggle sound"
            className="flex flex-col items-center justify-center px-3 py-1.5 pixel-corners-sm font-pixel text-[8px] text-muted h-full"
          >
            {soundOn ? <FiVolume2 size={14} /> : <FiVolumeX size={14} />}
          </button>
        </li>
      </ul>
    </nav>
  );
}
