"use client";

import { motion } from "framer-motion";
import type { Certificate } from "@/types";
import TypeBadge from "@/components/ui/TypeBadge";
import PixelPanel from "@/components/ui/PixelPanel";
import { trainer } from "@/data/trainer";
import { cn } from "@/lib/utils";

const rarityColors: Record<Certificate["rarity"], string> = {
  Common: "text-muted",
  Uncommon: "text-type-grass",
  Rare: "text-accent-blue",
  Legendary: "text-accent-gold",
};

interface TMCardProps {
  cert: Certificate;
}

export default function TMCard({ cert }: TMCardProps) {
  const content = (
    <PixelPanel
      className={cn(
        "p-5 h-full flex flex-col gap-3 transition-colors",
        cert.viewCertificate && "hover:pixel-border-accent"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="font-pixel text-xs text-accent-gold">{cert.tmNumber}</span>
        <TypeBadge type={cert.type} />
      </div>
      <h3 className="font-pixel text-sm text-foreground leading-snug">{cert.name}</h3>
      <p className="font-retro text-base text-muted">{cert.issuer}</p>
      <p className={cn("font-pixel text-[9px]", rarityColors[cert.rarity])}>
        {cert.rarity.toUpperCase()}
      </p>

      <div className="mt-auto pt-2 space-y-1">
        <p className="font-retro text-lg text-foreground leading-snug">
          {trainer.name} used {cert.tmNumber}!
        </p>
        <p className="font-retro text-lg text-type-grass leading-snug">
          {cert.skillLearned} was learned!
        </p>
        {cert.viewCertificate ? (
          <p className="font-pixel text-[9px] text-accent-blue pt-1">
            Tap to view certificate »
          </p>
        ) : (
          <span className="font-pixel text-[9px] px-3 py-2 pixel-corners-sm bg-panel-light text-muted inline-block mt-1">
            Coming Soon
          </span>
        )}
      </div>
    </PixelPanel>
  );

  if (!cert.viewCertificate) {
    return <div className="h-full">{content}</div>;
  }

  return (
    <motion.a
      href={cert.viewCertificate}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -4 }}
      whileTap={{ y: -1 }}
      className="block h-full"
    >
      {content}
    </motion.a>
  );
}
