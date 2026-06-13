"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";

const PARTICLE_COUNT = 22;
const COLORS = ["bg-accent-gold", "bg-accent-blue", "bg-type-grass", "bg-accent"];

// Deterministic "random" placement so server and client markup match.
const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => {
  const seed = i * 137.508; // golden angle spread
  const left = seed % 100;
  const top = (seed * 1.91) % 100;
  const size = 4 + (i % 4) * 2;
  const duration = 6 + (i % 5) * 1.5;
  const delay = (i % 7) * 0.7;
  const color = COLORS[i % COLORS.length];
  return { left, top, size, duration, delay, color };
});

export default function PixelParticles() {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) return null;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {particles.map((p, i) => (
        <span
          key={i}
          className={`absolute rounded-[2px] opacity-25 animate-float-slow ${p.color}`}
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
