"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FiX, FiGithub, FiExternalLink } from "react-icons/fi";
import type { Project } from "@/types";
import TypeBadge from "@/components/ui/TypeBadge";
import PixelButton from "@/components/ui/PixelButton";
import PixelPanel from "@/components/ui/PixelPanel";
import { cn } from "@/lib/utils";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-background-deep/80 backdrop-blur-sm px-4 py-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-2xl max-h-full overflow-y-auto scrollbar-pixel"
            initial={{ scale: 0.85, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 30 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
          >
            <PixelPanel accent className="p-6 sm:p-8 relative">
              <button
                onClick={onClose}
                aria-label="Close project summary"
                className="absolute top-4 right-4 text-muted hover:text-foreground transition-colors"
              >
                <FiX size={22} />
              </button>

              <p className="font-pixel text-[10px] text-accent-gold mb-2">PROJECT SUMMARY</p>
              <div className="flex items-center gap-3 mb-4 pr-8">
                <h3 className="font-pixel text-base sm:text-xl text-foreground">{project.name}</h3>
                <TypeBadge type={project.type} />
              </div>

              <PixelPanel className="p-4 mb-4">
                <p className="font-pixel text-[10px] text-accent-blue mb-1">
                  ABILITY: {project.ability.name}
                </p>
                <p className="font-retro text-lg text-foreground">{project.ability.description}</p>
              </PixelPanel>

              <p className="font-body text-sm sm:text-base text-muted leading-relaxed mb-5">
                {project.description}
              </p>

              <div className="mb-5">
                <p className="font-pixel text-[10px] text-accent-gold mb-2">TECH STACK</p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-pixel text-[9px] px-2 py-1 bg-panel-light text-foreground pixel-corners-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <p className="font-pixel text-[10px] text-accent-gold mb-3">EVOLUTION TIMELINE</p>
                <div className="space-y-3">
                  {project.evolution.map((stage) => (
                    <div
                      key={stage.stage}
                      className={cn(
                        "flex gap-3 items-start p-3 pixel-corners-sm",
                        stage.unlocked ? "bg-panel-light" : "bg-background-deep/60 opacity-60"
                      )}
                    >
                      <span className="font-pixel text-xs text-accent-gold shrink-0">
                        {stage.stage}
                      </span>
                      <div>
                        <p className="font-pixel text-[10px] text-foreground">{stage.title}</p>
                        <p className="font-body text-sm text-muted mt-1">
                          {stage.unlocked ? stage.description : "??? Not yet evolved"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <PixelButton href={project.github} external variant="ghost">
                  <FiGithub /> View Code
                </PixelButton>
                {project.liveDemo ? (
                  <PixelButton href={project.liveDemo} external variant="gold">
                    <FiExternalLink /> Live Demo
                  </PixelButton>
                ) : (
                  <span className="font-pixel text-[9px] px-3 py-2 pixel-corners-sm bg-panel-light text-muted self-center">
                    Live Demo Coming Soon
                  </span>
                )}
              </div>
            </PixelPanel>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
