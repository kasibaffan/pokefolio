"use client";

import { motion } from "framer-motion";
import type { StatBlock } from "@/types";
import { cn } from "@/lib/utils";

interface StatHexChartProps {
  stats: StatBlock[];
  activeKey?: string | null;
}

const SIZE = 280;
const CENTER = SIZE / 2;
const RADIUS = SIZE * 0.34;
const LEVELS = [0.25, 0.5, 0.75, 1];

function getPoint(index: number, total: number, fraction: number) {
  const angle = (Math.PI / 180) * (-90 + index * (360 / total));
  return {
    x: CENTER + Math.cos(angle) * RADIUS * fraction,
    y: CENTER + Math.sin(angle) * RADIUS * fraction,
  };
}

function pointsToString(points: { x: number; y: number }[]) {
  return points.map((p) => `${p.x},${p.y}`).join(" ");
}

export default function StatHexChart({ stats, activeKey }: StatHexChartProps) {
  const total = stats.length;

  const grids = LEVELS.map((level) =>
    pointsToString(stats.map((_, i) => getPoint(i, total, level)))
  );

  const axisPoints = stats.map((_, i) => getPoint(i, total, 1));

  const dataPoints = pointsToString(
    stats.map((stat, i) => getPoint(i, total, stat.value / 100))
  );

  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="w-full max-w-md mx-auto">
      {grids.map((points, i) => (
        <polygon key={i} points={points} fill="none" stroke="var(--line)" strokeWidth={1} />
      ))}
      {axisPoints.map((point, i) => (
        <line
          key={i}
          x1={CENTER}
          y1={CENTER}
          x2={point.x}
          y2={point.y}
          stroke="var(--line)"
          strokeWidth={1}
        />
      ))}
      <motion.polygon
        points={dataPoints}
        fill="var(--accent-blue)"
        fillOpacity={0.25}
        stroke="var(--accent-blue)"
        strokeWidth={2}
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ transformOrigin: `${CENTER}px ${CENTER}px` }}
      />
      {stats.map((stat, i) => {
        const dot = getPoint(i, total, stat.value / 100);
        const label = getPoint(i, total, 1.22);
        const isActive = activeKey === stat.key;
        return (
          <g key={stat.key}>
            <circle cx={dot.x} cy={dot.y} r={3} fill="var(--accent-gold)" />
            <text
              x={label.x}
              y={label.y}
              textAnchor="middle"
              dominantBaseline="middle"
              className={cn(
                "font-pixel fill-current",
                isActive ? "text-accent-gold" : "text-muted"
              )}
              style={{ fontSize: "8px" }}
            >
              {stat.shortLabel}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
