"use client";

import { useState } from "react";
import { trainerStats } from "@/data/skills";
import SectionWrapper from "@/components/ui/SectionWrapper";
import PixelPanel from "@/components/ui/PixelPanel";
import StatHexChart from "./StatHexChart";
import { cn } from "@/lib/utils";

export default function TrainerStatsSection() {
  const [activeKey, setActiveKey] = useState<string | null>(null);

  return (
    <SectionWrapper
      id="trainer-stats"
      eyebrow="BASE STATS"
      title="Trainer Stats"
      subtitle="Real-world skills, mapped onto a classic stat spread. Hover a stat to highlight it."
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <PixelPanel className="p-6">
          <StatHexChart stats={trainerStats} activeKey={activeKey} />
        </PixelPanel>
        <div className="space-y-3">
          {trainerStats.map((stat) => (
            <PixelPanel
              key={stat.key}
              className={cn(
                "p-4 transition-colors",
                activeKey === stat.key && "pixel-border-accent"
              )}
              onMouseEnter={() => setActiveKey(stat.key)}
              onMouseLeave={() => setActiveKey(null)}
            >
              <div className="flex items-center justify-between mb-2">
                <p className="font-pixel text-[10px] sm:text-xs text-foreground">{stat.label}</p>
                <p className="font-pixel text-xs text-accent-gold">{stat.value}</p>
              </div>
              <div className="h-2 w-full bg-background-deep pixel-corners-sm overflow-hidden mb-3">
                <div
                  className="h-full bg-accent-blue"
                  style={{ width: `${stat.value}%` }}
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {stat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-pixel text-[8px] px-2 py-1 bg-panel-light text-muted pixel-corners-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </PixelPanel>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
