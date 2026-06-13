"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

export default function SectionWrapper({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className,
}: SectionWrapperProps) {
  return (
    <motion.section
      id={id}
      className={cn(
        "relative w-full px-4 sm:px-8 lg:px-16 py-16 sm:py-20 scroll-mt-24",
        className
      )}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          {eyebrow && (
            <p className="font-pixel text-[10px] text-accent-gold mb-2 tracking-widest">
              {eyebrow}
            </p>
          )}
          <h2 className="font-pixel text-lg sm:text-2xl md:text-3xl text-foreground text-pixel-shadow">
            {title}
          </h2>
          {subtitle && (
            <p className="font-retro text-lg sm:text-xl text-muted mt-3 max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
        {children}
      </div>
    </motion.section>
  );
}
