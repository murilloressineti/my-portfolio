import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { layoutTransition } from "@/config/animations";
import type { Project } from "@/constants/projects";

import ProjectCard from "./ProjectCard";
import type { CoverComposition } from "./ProjectCover";

interface ProjectGridProps {
  projects: Project[];
  showTechnologies?: boolean;
  coverComposition?: CoverComposition;
  animateFilter?: boolean;
  heading?: "h2" | "h3";
  category?: Project["category"];
}

export default function ProjectGrid({
  projects,
  heading,
  category,
  animateFilter,
  coverComposition,
  showTechnologies,
}: ProjectGridProps) {
  const reduced = useReducedMotion();
  const cards = projects.map(project => (
    <ProjectCard key={project.id} project={project} heading={heading} category={category} coverComposition={coverComposition} showTechnologies={showTechnologies} />
  ));

  return (
    <div className="relative grid gap-8.75 editorial-mobile:grid-cols-2 editorial-mobile:gap-x-8.5 editorial-mobile:gap-y-13">
      {animateFilter && !reduced ? (
        <AnimatePresence initial={false} mode="popLayout">
          {cards.map(card => (
            <motion.div
              key={card.key}
              layout="position"
              className="min-w-0"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97, pointerEvents: "none", transition: { duration: 0.14 } }}
              transition={layoutTransition}
            >
              {card}
            </motion.div>
          ))}
        </AnimatePresence>
      ) : cards}
    </div>
  );
}
