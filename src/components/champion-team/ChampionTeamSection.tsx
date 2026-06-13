"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import SectionWrapper from "@/components/ui/SectionWrapper";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import type { Project } from "@/types";

export default function ChampionTeamSection() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <SectionWrapper
      id="champion-team"
      eyebrow="MY LINEUP"
      title="Champion Team"
      subtitle="A team of four signature projects, ready to battle any technical challenge. Click a card to open its summary page."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} onOpen={setSelected} />
        ))}
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </SectionWrapper>
  );
}
