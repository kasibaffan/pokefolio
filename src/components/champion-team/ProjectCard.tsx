"use client";

import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import type { Project } from "@/types";
import TypeBadge from "@/components/ui/TypeBadge";
import PixelPanel from "@/components/ui/PixelPanel";
import PixelButton from "@/components/ui/PixelButton";
import { useSound } from "@/hooks/useSound";

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
}

export default function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const { play } = useSound();

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="h-full"
    >
      <PixelPanel
        className="p-5 h-full flex flex-col gap-3 cursor-pointer"
        onClick={() => {
          onOpen(project);
          play("select");
        }}
      >
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-pixel text-sm sm:text-base text-foreground leading-snug">
            {project.name}
          </h3>
          <TypeBadge type={project.type} />
        </div>
        <p className="font-retro text-base text-accent-gold">
          Ability: {project.ability.name}
        </p>
        <p className="font-body text-sm text-muted line-clamp-3">{project.description}</p>
        <div className="flex flex-wrap gap-1.5 mt-1">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="font-pixel text-[8px] px-2 py-1 bg-panel-light text-muted pixel-corners-sm"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="font-pixel text-[8px] px-2 py-1 bg-panel-light text-muted pixel-corners-sm">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>
        <div className="flex gap-2 mt-auto pt-2" onClick={(e) => e.stopPropagation()}>
          <PixelButton href={project.github} external variant="ghost">
            <FiGithub /> Code
          </PixelButton>
          {project.liveDemo ? (
            <PixelButton href={project.liveDemo} external variant="gold">
              <FiExternalLink /> Live Demo
            </PixelButton>
          ) : (
            <span className="font-pixel text-[9px] px-3 py-2 pixel-corners-sm bg-panel-light text-muted">
              Coming Soon
            </span>
          )}
        </div>
      </PixelPanel>
    </motion.div>
  );
}
